import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Editor, { loader } from '@monaco-editor/react';
import { io } from 'socket.io-client';
import { useAuth } from '../../context/AuthContext';
import DropDown from '../DropDown';
import axios from 'axios';
import { API_BASE_URL } from '../../config';
import {
  FaUsers,
  FaCopy,
  FaCheck,
  FaPlay,
  FaComments,
  FaSignOutAlt,
  FaPaperPlane,
  FaCode,
  FaLaptopCode,
} from 'react-icons/fa';

const SOCKET_SERVER_URL = API_BASE_URL;

const CollaborativeRoom = () => {
  const { roomId: urlRoomId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [roomId, setRoomId] = useState(urlRoomId || '');
  const [inRoom, setInRoom] = useState(false);
  const [customRoomInput, setCustomRoomInput] = useState('');

  // Socket & Room States
  const [socket, setSocket] = useState(null);
  const [roomUsers, setRoomUsers] = useState([]);
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState('// Welcome to Real-Time Pair Programming!\nfunction greet() {\n  console.log("Hello from Collaborative Room");\n}\ngreet();');
  const [isCopied, setIsCopied] = useState(false);

  // Chat Drawer State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [messageInput, setMessageInput] = useState('');

  // Execution State
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  const editorRef = useRef(null);
  const isRemoteChange = useRef(false);

  // Theme observer
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    loader.init().then((monaco) => {
      monaco.editor.defineTheme('leetDark', {
        base: 'vs-dark',
        inherit: true,
        rules: [{ token: 'keyword', foreground: 'c678dd', fontStyle: 'bold' }],
        colors: { 'editor.background': '#1e1e2f' },
      });
    });
  }, []);

  // Initialize Socket Connection
  useEffect(() => {
    const s = io(SOCKET_SERVER_URL, {
      autoConnect: true,
      reconnectionAttempts: 5,
    });
    setSocket(s);

    s.on('room-state', ({ code: initialCode, language: initialLang, users, messages }) => {
      if (initialCode) setCode(initialCode);
      if (initialLang) setLanguage(initialLang);
      if (users) setRoomUsers(users);
      if (messages) setChatMessages(messages);
    });

    s.on('user-joined', ({ user: newUser, users }) => {
      setRoomUsers(users);
    });

    s.on('user-left', ({ socketId, users }) => {
      setRoomUsers(users);
    });

    s.on('code-update', ({ code: newCode }) => {
      isRemoteChange.current = true;
      setCode(newCode);
      if (editorRef.current && editorRef.current.getValue() !== newCode) {
        editorRef.current.setValue(newCode);
      }
      setTimeout(() => {
        isRemoteChange.current = false;
      }, 50);
    });

    s.on('language-update', ({ language: newLang }) => {
      setLanguage(newLang);
    });

    s.on('receive-message', (msgObj) => {
      setChatMessages((prev) => [...prev, msgObj]);
    });

    return () => {
      s.disconnect();
    };
  }, []);

  // Handle joining room
  const handleJoinRoom = (targetRoomId) => {
    if (!targetRoomId || !socket) return;
    const finalRoomId = targetRoomId.toLowerCase().trim();
    setRoomId(finalRoomId);

    const username = user?.fullName || user?.username || 'Guest Developer';
    const avatar = user?.avatar || null;

    socket.emit('join-room', { roomId: finalRoomId, username, avatar });
    setInRoom(true);
    navigate(`/collaborate/${finalRoomId}`, { replace: true });
  };

  const handleCreateNewRoom = () => {
    const generatedId = 'room-' + Math.random().toString(36).substring(2, 8);
    handleJoinRoom(generatedId);
  };

  const handleCopyRoomId = () => {
    navigator.clipboard.writeText(roomId);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleEditorChange = (value) => {
    if (isRemoteChange.current) return;
    setCode(value || '');
    if (socket && inRoom) {
      socket.emit('code-change', { roomId, code: value || '' });
    }
  };

  const handleLanguageChange = (newLang) => {
    setLanguage(newLang);
    if (socket && inRoom) {
      socket.emit('language-change', { roomId, language: newLang });
    }
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messageInput.trim() || !socket || !inRoom) return;
    const sender = user?.fullName || user?.username || 'Guest';
    socket.emit('send-message', { roomId, text: messageInput.trim(), sender });
    setMessageInput('');
  };

  const handleRunCode = async () => {
    const currentCode = editorRef.current ? editorRef.current.getValue() : code;
    setIsRunning(true);
    setOutput('Compiling and executing code...');

    try {
      const res = await axios.post(`${API_BASE_URL}/`, {
        code: currentCode,
        language,
      });
      setOutput(res.data.output || 'Execution complete (no output).');
    } catch (err) {
      setOutput(err.response?.data?.error || err.message || 'Error executing code.');
    } finally {
      setIsRunning(false);
    }
  };

  // Join Room Landing Screen
  if (!inRoom) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-[#0f1117] flex items-center justify-center p-6 transition-colors">
        <div className="bg-white dark:bg-[#181a26] border border-gray-200 dark:border-gray-800 p-8 rounded-2xl shadow-xl max-w-md w-full text-center space-y-6">
          <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/60 rounded-2xl flex items-center justify-center mx-auto text-purple-600 dark:text-purple-300 text-3xl shadow">
            <FaLaptopCode />
          </div>

          <div>
            <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white">Live Pair Programming</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Collaborate in real time with synchronized typing, language switching, and live chat.
            </p>
          </div>

          <div className="space-y-3">
            <button
              onClick={handleCreateNewRoom}
              className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm rounded-xl shadow-lg transition active:scale-95 flex items-center justify-center gap-2"
            >
              <FaCode /> Create New Collaboration Room
            </button>

            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-gray-200 dark:border-gray-800"></div>
              <span className="flex-shrink mx-4 text-xs font-semibold text-gray-400 uppercase">Or Join Existing</span>
              <div className="flex-grow border-t border-gray-200 dark:border-gray-800"></div>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={customRoomInput}
                onChange={(e) => setCustomRoomInput(e.target.value)}
                placeholder="Enter Room ID (e.g. room-abc123)"
                className="flex-1 px-4 py-2.5 text-sm bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button
                onClick={() => handleJoinRoom(customRoomInput)}
                disabled={!customRoomInput.trim()}
                className="px-5 py-2.5 bg-gray-800 dark:bg-gray-700 hover:bg-gray-900 dark:hover:bg-gray-600 text-white font-bold text-sm rounded-xl transition disabled:opacity-50"
              >
                Join
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#0f1117] text-gray-900 dark:text-gray-100 flex flex-col font-sans">
      {/* Room Header Bar */}
      <div className="px-6 py-3 bg-gray-50 dark:bg-[#161822] border-b border-gray-200 dark:border-gray-800 flex items-center justify-between shadow-sm">
        {/* Left: Room Badge & Copy */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-purple-100 dark:bg-purple-950/60 border border-purple-300 dark:border-purple-800 px-3 py-1.5 rounded-lg text-xs font-bold text-purple-700 dark:text-purple-300">
            <span>Room: {roomId}</span>
            <button
              onClick={handleCopyRoomId}
              className="hover:text-purple-900 dark:hover:text-white transition ml-1"
              title="Copy Room ID"
            >
              {isCopied ? <FaCheck className="text-green-500" /> : <FaCopy />}
            </button>
          </div>

          {/* Active Collaborators Avatars */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-gray-500 dark:text-gray-400 font-semibold flex items-center gap-1">
              <FaUsers /> {roomUsers.length} Online:
            </span>
            <div className="flex -space-x-2">
              {roomUsers.map((u) => (
                <div
                  key={u.socketId}
                  className="w-7 h-7 rounded-full bg-purple-600 text-white font-bold text-xs flex items-center justify-center border-2 border-white dark:border-gray-900 shadow relative"
                  title={u.username}
                >
                  {u.username.charAt(0).toUpperCase()}
                  <span className="w-2 h-2 bg-green-500 rounded-full absolute bottom-0 right-0 border border-white dark:border-gray-900"></span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          <DropDown lang={language} handleClick={handleLanguageChange} />

          <button
            onClick={handleRunCode}
            disabled={isRunning}
            className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold bg-purple-600 hover:bg-purple-700 text-white rounded-lg shadow transition active:scale-95 disabled:opacity-50"
          >
            <FaPlay className="text-[10px]" /> Run Code
          </button>

          <button
            onClick={() => setIsChatOpen(!isChatOpen)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg transition relative"
          >
            <FaComments /> Chat ({chatMessages.length})
          </button>

          <button
            onClick={() => {
              setInRoom(false);
              navigate('/practice');
            }}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-300 hover:bg-red-200 dark:hover:bg-red-900 rounded-lg transition"
          >
            <FaSignOutAlt /> Leave
          </button>
        </div>
      </div>

      {/* Editor & Console Split View */}
      <div className="flex flex-col lg:flex-row flex-grow h-[calc(100vh-60px)] overflow-hidden relative">
        {/* Left / Main: Monaco Editor */}
        <div className="flex-1 flex flex-col bg-white dark:bg-[#1e1e2f]">
          <div className="flex-1 h-3/5 border-b border-gray-200 dark:border-gray-800">
            <Editor
              theme={isDark ? 'leetDark' : 'vs'}
              height="100%"
              language={language}
              value={code}
              onChange={handleEditorChange}
              options={{
                fontSize: 15,
                lineHeight: 24,
                fontFamily: 'Fira Code, monospace',
                automaticLayout: true,
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                wordWrap: 'on',
                tabSize: 2,
                padding: { top: 10, bottom: 10 },
              }}
              onMount={(editor) => {
                editorRef.current = editor;
              }}
            />
          </div>

          {/* Bottom Output Console */}
          <div className="h-2/5 bg-gray-50 dark:bg-[#141625] p-4 font-mono text-xs overflow-y-auto border-t border-gray-200 dark:border-gray-800">
            <span className="text-gray-500 dark:text-gray-400 block mb-2 font-bold uppercase tracking-wider">
              Output Console
            </span>
            <pre className="whitespace-pre-wrap leading-relaxed text-gray-900 dark:text-gray-100">
              {output || 'Click "Run Code" to execute synchronized code across room members.'}
            </pre>
          </div>
        </div>

        {/* Right Drawer: Live Room Chat */}
        {isChatOpen && (
          <div className="w-full lg:w-80 h-full bg-white dark:bg-[#181a26] border-l border-gray-200 dark:border-gray-800 flex flex-col shadow-2xl z-20">
            <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between bg-gray-50 dark:bg-[#161822]">
              <h3 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <FaComments className="text-purple-600" /> Room Chat
              </h3>
              <button
                onClick={() => setIsChatOpen(false)}
                className="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
              {chatMessages.length === 0 ? (
                <p className="text-gray-400 italic text-center py-6">No messages yet. Say hello!</p>
              ) : (
                chatMessages.map((msg) => (
                  <div key={msg.id} className="p-2.5 bg-gray-100 dark:bg-gray-900 rounded-lg space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-gray-500 dark:text-gray-400">
                      <span className="font-bold text-purple-600 dark:text-purple-400">{msg.sender}</span>
                      <span>{msg.time}</span>
                    </div>
                    <p className="text-gray-800 dark:text-gray-200">{msg.text}</p>
                  </div>
                ))
              )}
            </div>

            {/* Send Message Form */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-gray-200 dark:border-gray-800 flex gap-2">
              <input
                type="text"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg text-xs text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button
                type="submit"
                disabled={!messageInput.trim()}
                className="px-3 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-xs font-bold transition disabled:opacity-50"
              >
                <FaPaperPlane />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default CollaborativeRoom;
