import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import compileRun from "compile-run";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import axios from "axios";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { createServer } from "http";
import { execSync } from "child_process";
import { Server } from "socket.io";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
import User from "./models/User.js";
import Snippet from "./models/Snippet.js";
import Submission from "./models/Submission.js";
import SolutionPost from "./models/SolutionPost.js";
import CustomProblem from "./models/CustomProblem.js";
import { runUniversalTestSuite } from "./testRunner.js";

dotenv.config();

// ==============================
// Global Error Handlers — Prevent server crash from unhandled errors
// ==============================
process.on("uncaughtException", (err) => {
  console.error("⚠️ Uncaught Exception (server kept alive):", err.message);
});

process.on("unhandledRejection", (reason) => {
  console.error("⚠️ Unhandled Rejection (server kept alive):", reason);
});

const app = express();
const port = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || "codeeditor_secret_jwt_key_2026";
const rawMongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/codeeditor";
const MONGODB_URI = rawMongoUri.trim().replace(/^["']|["']$/g, '');

let mongoConnectionError = null;

async function ensureDbConnected() {
  if (mongoose.connection.readyState === 0) {
    try {
      console.log("🔄 Connecting to MongoDB...");
      await mongoose.connect(MONGODB_URI, {
        serverSelectionTimeoutMS: 10000,
      });
      mongoConnectionError = null;
      console.log("✅ MongoDB Connected Successfully");
    } catch (err) {
      mongoConnectionError = err.message;
      console.error("❌ MongoDB Connection Error:", err.message);
    }
  }
}

// Initial connection attempt
ensureDbConnected();

mongoose.connection.on("error", (err) => {
  mongoConnectionError = err.message;
  console.error("❌ Mongoose error event:", err.message);
});

mongoose.connection.on("connected", () => {
  mongoConnectionError = null;
  console.log("✅ Mongoose connected event fired");
});

app.use(cors());

// Configure 50MB payload limits for base64 image avatar uploads
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

app.get("/api/health", async (req, res) => {
  await ensureDbConnected();
  res.json({
    status: "ok",
    dbState: mongoose.connection.readyState, // 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting
    dbStateLabel: ["disconnected", "connected", "connecting", "disconnecting"][mongoose.connection.readyState] || "unknown",
    mongoError: mongoConnectionError,
  });
});

// Create HTTP Server & Attach Socket.io
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

// Socket.io Real-Time Collaboration Memory Store
const roomState = new Map();

io.on("connection", (socket) => {
  console.log(`🔌 New Socket Connected: ${socket.id}`);

  // Join Collaboration Room
  socket.on("join-room", ({ roomId, username, avatar }) => {
    socket.join(roomId);

    if (!roomState.has(roomId)) {
      roomState.set(roomId, {
        code: `// Real-Time Collaboration Room: ${roomId}\nfunction solution() {\n  console.log("Hello Collaborators!");\n}\nsolution();`,
        language: "javascript",
        users: [],
        messages: [],
      });
    }

    const room = roomState.get(roomId);
    
    const existingUserIdx = room.users.findIndex((u) => u.socketId === socket.id);
    const userInfo = {
      socketId: socket.id,
      username: username || `Dev-${socket.id.slice(0, 4)}`,
      avatar: avatar || null,
    };

    if (existingUserIdx >= 0) {
      room.users[existingUserIdx] = userInfo;
    } else {
      room.users.push(userInfo);
    }

    socket.roomId = roomId;

    socket.emit("room-state", {
      code: room.code,
      language: room.language,
      users: room.users,
      messages: room.messages,
    });

    socket.to(roomId).emit("user-joined", {
      user: userInfo,
      users: room.users,
    });

    console.log(`👤 ${userInfo.username} joined room: ${roomId} (Total: ${room.users.length})`);
  });

  socket.on("code-change", ({ roomId, code }) => {
    if (roomState.has(roomId)) {
      const room = roomState.get(roomId);
      room.code = code;
      socket.to(roomId).emit("code-update", { code });
    }
  });

  socket.on("language-change", ({ roomId, language }) => {
    if (roomState.has(roomId)) {
      const room = roomState.get(roomId);
      room.language = language;
      io.in(roomId).emit("language-update", { language });
    }
  });

  socket.on("send-message", ({ roomId, text, sender }) => {
    if (roomState.has(roomId)) {
      const room = roomState.get(roomId);
      const msgObj = {
        id: Date.now(),
        sender: sender || "Anonymous",
        text,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      room.messages.push(msgObj);
      if (room.messages.length > 50) room.messages.shift();

      io.in(roomId).emit("receive-message", msgObj);
    }
  });

  socket.on("disconnect", () => {
    const roomId = socket.roomId;
    if (roomId && roomState.has(roomId)) {
      const room = roomState.get(roomId);
      room.users = room.users.filter((u) => u.socketId !== socket.id);
      
      io.in(roomId).emit("user-left", {
        socketId: socket.id,
        users: room.users,
      });

      if (room.users.length === 0) {
        setTimeout(() => {
          if (roomState.has(roomId) && roomState.get(roomId).users.length === 0) {
            roomState.delete(roomId);
            console.log(`🧹 Cleaned up empty room: ${roomId}`);
          }
        }, 600000);
      }
    }
    console.log(`❌ Socket Disconnected: ${socket.id}`);
  });
});

// Judge0 Language ID Mapping
const JUDGE0_LANG_IDS = {
  java: 62,
  python: 71,
  py: 71,
  cpp: 54,
  "c++": 54,
  c: 50,
  javascript: 63,
  js: 63,
  node: 63,
  typescript: 74,
  ts: 74,
  go: 60,
  golang: 60,
  rust: 73,
  rs: 73,
  ruby: 72,
  rb: 72,
  php: 68,
};

async function runWithJudge0(language, code) {
  const langId = JUDGE0_LANG_IDS[language.toLowerCase()] || 71;
  const res = await axios.post("https://ce.judge0.com/submissions?wait=true", {
    source_code: code,
    language_id: langId,
  });
  const data = res.data || {};
  const output = data.stdout || data.compile_output || data.stderr || "Code executed successfully (no output).";
  const stderr = data.stderr || data.compile_output || "";

  return {
    output: output.trim(),
    stderr: stderr.trim(),
    exitCode: data.status?.id === 3 ? 0 : 1,
    status: data.status?.description || "Completed",
    engine: "Judge0 Cloud Engine",
  };
}

// Check if a compiler/runtime binary is available on this system
const compilerBinaryMap = {
  java: "javac",
  python: "python3",
  py: "python3",
  cpp: "g++",
  "c++": "g++",
  c: "gcc",
  javascript: "node",
  js: "node",
  node: "node",
};

const compilerAvailabilityCache = {};

function isCompilerAvailable(langKey) {
  if (compilerAvailabilityCache[langKey] !== undefined) {
    return compilerAvailabilityCache[langKey];
  }
  const binary = compilerBinaryMap[langKey];
  if (!binary) {
    compilerAvailabilityCache[langKey] = false;
    return false;
  }
  try {
    // 'which' on Linux/Mac, 'where' on Windows
    const cmd = process.platform === "win32" ? `where ${binary}` : `which ${binary}`;
    execSync(cmd, { stdio: "ignore" });
    compilerAvailabilityCache[langKey] = true;
    console.log(`✅ Compiler check: ${binary} is available locally`);
    return true;
  } catch {
    compilerAvailabilityCache[langKey] = false;
    console.log(`⚠️ Compiler check: ${binary} NOT found — will use Judge0 for ${langKey}`);
    return false;
  }
}

async function executeCodeHybrid(language, code) {
  const langKey = language.toLowerCase();
  const options = { compileTimeout: 5000, executionTimeout: 5000 };

  // Only attempt local compilation if the compiler binary actually exists
  if (isCompilerAvailable(langKey)) {
    try {
      let result;
      if (langKey === "java") {
        result = await compileRun.java.runSource(code, options);
      } else if (langKey === "python" || langKey === "py") {
        result = await compileRun.python.runSource(code, options);
      } else if (langKey === "cpp" || langKey === "c++") {
        result = await compileRun.cpp.runSource(code, options);
      } else if (langKey === "c") {
        result = await compileRun.c.runSource(code, options);
      } else if (langKey === "javascript" || langKey === "js" || langKey === "node") {
        result = await compileRun.node.runSource(code, options);
      }

      if (result && (result.stdout || result.stderr !== undefined) && result.exitCode === 0) {
        return {
          output: (result.stdout || result.stderr || "Code executed successfully.").trim(),
          stderr: (result.stderr || "").trim(),
          exitCode: result.exitCode,
          engine: "Local Host Compiler",
        };
      }
    } catch (err) {
      console.log(`Local compiler for ${language} failed: ${err.message}, routing to Judge0 engine...`);
    }
  }

  // Fallback to Judge0 Cloud Engine
  try {
    return await runWithJudge0(language, code);
  } catch (judge0Err) {
    console.error(`Judge0 also failed for ${language}:`, judge0Err.message);
    return {
      output: `Execution failed: ${language} compiler is not available on this server and the fallback cloud engine is unreachable.`,
      stderr: judge0Err.message,
      exitCode: 1,
      engine: "None",
    };
  }
}

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Access denied. Token missing." });
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ error: "Invalid or expired token." });
    }
    req.user = decoded;
    next();
  });
};

const optionalAuthToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) return next();

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (!err) req.user = decoded;
    next();
  });
};

app.get("/", (req, res) => {
  res.send("CodeEditor Universal Test & Real-Time Socket.io Server Active");
});

// ==============================
// Authentication Routes (Mongoose / MongoDB)
// ==============================

app.post("/api/auth/register", async (req, res) => {
  try {
    await ensureDbConnected();
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: "Database is connecting or offline. Please check MongoDB Atlas connection." });
    }

    const { username, email, password, fullName } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ error: "Username, email, and password are required." });
    }

    const existingUser = await User.findOne({
      $or: [{ email: email.toLowerCase() }, { username }],
    });

    if (existingUser) {
      if (existingUser.email === email.toLowerCase()) {
        return res.status(400).json({ error: "Email already registered." });
      }
      return res.status(400).json({ error: "Username already taken." });
    }

    const user = new User({
      username,
      email: email.toLowerCase(),
      password,
      fullName: fullName || username,
    });

    await user.save();

    const token = jwt.sign({ id: user._id, username: user.username }, JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(201).json({
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        fullName: user.fullName,
        avatar: user.avatar,
      },
    });
  } catch (error) {
    console.error("Registration Error:", error);
    if (error.code === 11000) {
      return res.status(400).json({ error: "Username or email already registered." });
    }
    res.status(500).json({ error: error.message || "Server error during registration." });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    await ensureDbConnected();
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: "Database is connecting or offline. Please check MongoDB Atlas connection." });
    }

    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({ error: "Email/Username and password are required." });
    }

    const user = await User.findOne({
      $or: [
        { email: identifier.toLowerCase() },
        { username: identifier },
      ],
    });

    if (!user) {
      return res.status(400).json({ error: "Invalid credentials." });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ error: "Invalid credentials." });
    }

    const token = jwt.sign({ id: user._id, username: user.username }, JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(200).json({
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        fullName: user.fullName,
        avatar: user.avatar,
      },
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ error: error.message || "Server error during login." });
  }
});

app.get("/api/auth/me", authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) {
      return res.status(404).json({ error: "User not found." });
    }
    res.status(200).json({
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        fullName: user.fullName,
        avatar: user.avatar,
      },
    });
  } catch (error) {
    console.error("Auth Me Error:", error);
    res.status(500).json({ error: "Server error fetching user profile." });
  }
});

app.put("/api/auth/profile", authenticateToken, async (req, res) => {
  try {
    const { fullName, avatar, username } = req.body;
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ error: "User not found." });
    }

    if (username && username !== user.username) {
      const taken = await User.findOne({ username });
      if (taken) {
        return res.status(400).json({ error: "Username already taken." });
      }
      user.username = username;
    }

    if (fullName !== undefined) user.fullName = fullName;
    if (avatar !== undefined) user.avatar = avatar;

    await user.save();

    res.status(200).json({
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        fullName: user.fullName,
        avatar: user.avatar,
      },
    });
  } catch (error) {
    console.error("Update Profile Error:", error);
    res.status(500).json({ error: "Server error updating profile." });
  }
});

// ==============================
// Snippet Persistence Routes
// ==============================

app.post("/api/snippets", authenticateToken, async (req, res) => {
  try {
    const { title, code, language } = req.body;
    if (!code) {
      return res.status(400).json({ error: "Code content is required." });
    }

    const snippet = new Snippet({
      userId: req.user.id,
      title: title || "Untitled Snippet",
      code,
      language: language || "javascript",
    });

    await snippet.save();
    res.status(201).json({ snippet });
  } catch (error) {
    console.error("Save Snippet Error:", error);
    res.status(500).json({ error: "Failed to save snippet." });
  }
});

app.get("/api/snippets", authenticateToken, async (req, res) => {
  try {
    const snippets = await Snippet.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json({ snippets });
  } catch (error) {
    console.error("Fetch Snippets Error:", error);
    res.status(500).json({ error: "Failed to fetch snippets." });
  }
});

app.delete("/api/snippets/:id", authenticateToken, async (req, res) => {
  try {
    const snippet = await Snippet.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });
    if (!snippet) {
      return res.status(404).json({ error: "Snippet not found or unauthorized." });
    }
    res.status(200).json({ message: "Snippet deleted successfully." });
  } catch (error) {
    console.error("Delete Snippet Error:", error);
    res.status(500).json({ error: "Failed to delete snippet." });
  }
});

// ==============================
// Custom Problems Creation & Catalog Routes
// ==============================

app.post("/api/custom-problems", authenticateToken, async (req, res) => {
  try {
    const {
      title,
      difficulty,
      category,
      description,
      constraints,
      tags,
      starterCodes,
      testCases,
      solutionHint,
    } = req.body;

    if (!title || !description || !testCases || !Array.isArray(testCases)) {
      return res.status(400).json({ error: "Title, description, and testCases array are required." });
    }

    const user = await User.findById(req.user.id);

    const slug = title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");

    const existing = await CustomProblem.findOne({ slug });
    const finalSlug = existing ? `${slug}-${Date.now().toString().slice(-4)}` : slug;

    const problem = new CustomProblem({
      title,
      slug: finalSlug,
      difficulty: difficulty || "Easy",
      category: category || "Arrays & Hashing",
      description,
      constraints: constraints || [],
      tags: tags || [category || "Arrays & Hashing"],
      starterCodes: starterCodes || {},
      testCases,
      solutionHint: solutionHint || "",
      creatorId: req.user.id,
      creatorName: user.fullName || user.username,
    });

    await problem.save();
    res.status(201).json({ problem });
  } catch (error) {
    console.error("Create Custom Problem Error:", error);
    res.status(500).json({ error: "Failed to create custom problem." });
  }
});

app.get("/api/custom-problems", async (req, res) => {
  try {
    const problems = await CustomProblem.find().sort({ createdAt: -1 });
    res.status(200).json({ problems });
  } catch (error) {
    console.error("Fetch Custom Problems Error:", error);
    res.status(500).json({ error: "Failed to fetch custom problems." });
  }
});

app.get("/api/custom-problems/:slug", async (req, res) => {
  try {
    const problem = await CustomProblem.findOne({ slug: req.params.slug });
    if (!problem) {
      return res.status(404).json({ error: "Custom problem not found." });
    }
    res.status(200).json({ problem });
  } catch (error) {
    console.error("Fetch Custom Problem Slug Error:", error);
    res.status(500).json({ error: "Failed to fetch custom problem." });
  }
});

// ==============================
// Community Solutions & Discussions Routes
// ==============================

app.post("/api/solutions", authenticateToken, async (req, res) => {
  try {
    const { problemId, title, language, code, explanation } = req.body;

    if (!problemId || !title || !language || !code) {
      return res.status(400).json({ error: "Title, language, and code are required." });
    }

    const user = await User.findById(req.user.id);

    const post = new SolutionPost({
      problemId,
      userId: req.user.id,
      username: user.fullName || user.username,
      userAvatar: user.avatar || null,
      title,
      language: language.toLowerCase(),
      code,
      explanation: explanation || "",
    });

    await post.save();
    res.status(201).json({ post });
  } catch (error) {
    console.error("Post Solution Error:", error);
    res.status(500).json({ error: "Failed to post solution." });
  }
});

app.get("/api/solutions/:problemId", async (req, res) => {
  try {
    const { problemId } = req.params;
    const { language } = req.query;

    const filter = { problemId };
    if (language && language !== "all") {
      filter.language = language.toLowerCase();
    }

    const posts = await SolutionPost.find(filter).sort({ upvoteCount: -1, createdAt: -1 });
    res.status(200).json({ posts });
  } catch (error) {
    console.error("Fetch Solutions Error:", error);
    res.status(500).json({ error: "Failed to fetch community solutions." });
  }
});

app.post("/api/solutions/:id/upvote", authenticateToken, async (req, res) => {
  try {
    const post = await SolutionPost.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ error: "Solution post not found." });
    }

    const userId = req.user.id;
    const hasUpvoted = post.upvotes.includes(userId);

    if (hasUpvoted) {
      post.upvotes.pull(userId);
    } else {
      post.upvotes.push(userId);
    }

    post.upvoteCount = post.upvotes.length;
    await post.save();

    res.status(200).json({ post });
  } catch (error) {
    console.error("Upvote Solution Error:", error);
    res.status(500).json({ error: "Failed to toggle upvote." });
  }
});

// ==============================
// Problem Submission & Analytics Routes
// ==============================

app.post("/api/submissions", authenticateToken, async (req, res) => {
  try {
    const { problemId, problemTitle, difficulty, language, code, status } = req.body;

    if (!problemId || !code || !status) {
      return res.status(400).json({ error: "Missing required submission fields." });
    }

    const submission = new Submission({
      userId: req.user.id,
      problemId,
      problemTitle: problemTitle || problemId,
      difficulty: difficulty || "Easy",
      language: language || "java",
      code,
      status,
    });

    await submission.save();
    res.status(201).json({ submission });
  } catch (error) {
    console.error("Record Submission Error:", error);
    res.status(500).json({ error: "Failed to record submission." });
  }
});

app.get("/api/submissions/stats", authenticateToken, async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);

    const acceptedProblems = await Submission.distinct("problemId", {
      userId,
      status: "Accepted",
    });

    const acceptedDetails = await Submission.aggregate([
      { $match: { userId, status: "Accepted" } },
      { $group: { _id: "$problemId", difficulty: { $first: "$difficulty" }, language: { $first: "$language" } } },
    ]);

    let easyCount = 0;
    let mediumCount = 0;
    let hardCount = 0;
    const langCounts = {};

    acceptedDetails.forEach((item) => {
      if (item.difficulty === "Easy") easyCount++;
      else if (item.difficulty === "Medium") mediumCount++;
      else if (item.difficulty === "Hard") hardCount++;

      const langKey = item.language || "Java";
      langCounts[langKey] = (langCounts[langKey] || 0) + 1;
    });

    const recentSubmissions = await Submission.find({ userId })
      .sort({ createdAt: -1 })
      .limit(10);

    res.status(200).json({
      totalSolved: acceptedProblems.length,
      easyCount,
      mediumCount,
      hardCount,
      langCounts,
      recentSubmissions,
    });
  } catch (error) {
    console.error("Fetch Stats Error:", error);
    res.status(500).json({ error: "Failed to fetch user statistics." });
  }
});

// ==============================
// Universal LeetCode Test Verification Endpoint
// ==============================
app.post("/verify", optionalAuthToken, async (req, res) => {
  const { code, lan, language, problemId, problemTitle, difficulty, testCases } = req.body;

  const targetLang = lan || language;

  if (!code || !targetLang || !testCases || !Array.isArray(testCases)) {
    return res.status(400).json({ error: "Missing code, language, or testCases array." });
  }

  try {
    const evaluation = await runUniversalTestSuite(problemId, targetLang, code, testCases);

    if (req.user) {
      try {
        const subStatus = evaluation.allPassed ? "Accepted" : evaluation.errorMessage ? "Error" : "Wrong Answer";
        await new Submission({
          userId: req.user.id,
          problemId: problemId || "custom-problem",
          problemTitle: problemTitle || problemId || "Problem",
          difficulty: difficulty || "Easy",
          language: targetLang,
          code,
          status: subStatus,
        }).save();
      } catch (e) {
        console.error("Failed to save submission log:", e);
      }
    }

    return res.status(200).json(evaluation);
  } catch (err) {
    console.error("Verify Engine Error:", err);
    return res.status(500).json({ error: "Universal test suite execution error." });
  }
});

// ==============================
// Default Compilation Route
// ==============================
app.post("/", async (req, res) => {
  const code = req.body.code;
  const language = (req.body.lan || req.body.language || "").toLowerCase();

  if (!code || !language) {
    return res.status(400).send({ error: "Missing code or language." });
  }

  try {
    const result = await executeCodeHybrid(language, code);
    res.send({
      output: result.output,
      exitCode: result.exitCode,
      engine: result.engine,
    });
  } catch (error) {
    console.error("Execution Error:", error);
    res.status(500).send({ error: "Failed to execute code." });
  }
});

// Serve static React production build if available
const distPath = path.join(__dirname, "../../dist");
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get("*", (req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
}

httpServer.listen(port, () => {
  console.log(`✅ Socket.io & REST Server running on port ${port}`);
});
