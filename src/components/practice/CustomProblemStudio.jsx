import React, { useState } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import { API_BASE_URL } from '../../config';
import {
  FaPlus,
  FaTrash,
  FaArrowLeft,
  FaCheckCircle,
  FaExclamationCircle,
  FaCode,
  FaVial,
  FaLightbulb,
} from 'react-icons/fa';

const CustomProblemStudio = () => {
  const navigate = useNavigate();
  const { token, user } = useAuth();

  const [title, setTitle] = useState('');
  const [difficulty, setDifficulty] = useState('Easy');
  const [category, setCategory] = useState('Arrays & Hashing');
  const [description, setDescription] = useState('');
  const [constraintsText, setConstraintsText] = useState('1 <= nums.length <= 10^4\n-10^9 <= nums[i] <= 10^9');
  const [tagsText, setTagsText] = useState('Array, Hash Table');
  const [solutionHint, setSolutionHint] = useState('');

  // Starter Codes State
  const [javaStarter, setJavaStarter] = useState('class Solution {\n  public int solutionMethod(int[] nums) {\n    // Write your Java solution here\n    return 0;\n  }\n}');
  const [pythonStarter, setPythonStarter] = useState('class Solution:\n  def solutionMethod(self, nums):\n    # Write your Python solution here\n    pass');
  const [cppStarter, setCppStarter] = useState('class Solution {\npublic:\n  int solutionMethod(vector<int>& nums) {\n    // Write your C++ solution here\n    return 0;\n  }\n};');
  const [jsStarter, setJsStarter] = useState('function solutionMethod(nums) {\n  // Write your JavaScript solution here\n  return 0;\n}');

  // Test cases array
  const [testCases, setTestCases] = useState([
    { id: 1, inputString: '{"nums": [2, 7, 11, 15]}', expectedOutput: '9' },
    { id: 2, inputString: '{"nums": [3, 2, 4]}', expectedOutput: '6' },
  ]);

  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });

  const handleAddTestCase = () => {
    setTestCases([
      ...testCases,
      { id: Date.now(), inputString: '{"nums": []}', expectedOutput: '' },
    ]);
  };

  const handleRemoveTestCase = (id) => {
    if (testCases.length <= 1) return;
    setTestCases(testCases.filter((tc) => tc.id !== id));
  };

  const handleTestCaseChange = (id, field, val) => {
    setTestCases(
      testCases.map((tc) => (tc.id === id ? { ...tc, [field]: val } : tc))
    );
  };

  const handleSubmitProblem = async (e) => {
    e.preventDefault();
    if (!token) return;
    setSubmitting(true);
    setStatusMsg({ type: '', text: '' });

    // Parse constraints & tags
    const constraints = constraintsText
      .split('\n')
      .map((c) => c.trim())
      .filter(Boolean);
    const tags = tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    // Parse test cases
    const formattedTestCases = [];
    for (let i = 0; i < testCases.length; i++) {
      const tc = testCases[i];
      let parsedInput = {};
      try {
        parsedInput = JSON.parse(tc.inputString);
      } catch (err) {
        parsedInput = tc.inputString;
      }
      formattedTestCases.push({
        id: i + 1,
        input: parsedInput,
        expectedOutput: tc.expectedOutput.trim(),
      });
    }

    try {
      const res = await axios.post(
        `${API_BASE_URL}/api/custom-problems`,
        {
          title,
          difficulty,
          category,
          description,
          constraints,
          tags,
          starterCodes: {
            java: javaStarter,
            python: pythonStarter,
            cpp: cppStarter,
            javascript: jsStarter,
          },
          testCases: formattedTestCases,
          solutionHint,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setStatusMsg({ type: 'success', text: 'Custom problem created successfully!' });
      setTimeout(() => {
        navigate('/practice');
      }, 1500);
    } catch (err) {
      setStatusMsg({
        type: 'error',
        text: err.response?.data?.error || 'Failed to create problem.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0f1117] text-gray-900 dark:text-gray-100 p-6 transition-colors duration-300">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-800 pb-4">
          <div className="flex items-center gap-3">
            <NavLink
              to="/practice"
              className="flex items-center gap-1 text-sm font-semibold text-purple-600 dark:text-purple-400 hover:underline"
            >
              <FaArrowLeft /> Practice Hub
            </NavLink>
            <span className="text-gray-300 dark:text-gray-700">|</span>
            <h1 className="text-xl font-extrabold text-gray-900 dark:text-white">Custom Problem Studio</h1>
          </div>
        </div>

        {statusMsg.text && (
          <div
            className={`p-3 rounded-xl text-xs font-semibold flex items-center gap-2 ${
              statusMsg.type === 'success'
                ? 'bg-green-100 text-green-800 dark:bg-green-950/60 dark:text-green-300'
                : 'bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300'
            }`}
          >
            {statusMsg.type === 'success' ? <FaCheckCircle /> : <FaExclamationCircle />}
            {statusMsg.text}
          </div>
        )}

        <form onSubmit={handleSubmitProblem} className="space-y-6">
          {/* Section 1: Basic Info */}
          <div className="bg-white dark:bg-[#181a26] border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-2">
              1. Basic Problem Metadata
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">Problem Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Valid Palindrome II"
                  className="w-full px-3 py-2 rounded-lg border dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">Difficulty</label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">DSA Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                >
                  <option value="Arrays & Hashing">Arrays & Hashing</option>
                  <option value="Two Pointers">Two Pointers</option>
                  <option value="Sliding Window">Sliding Window</option>
                  <option value="Stack & Queues">Stack & Queues</option>
                  <option value="Binary Search">Binary Search</option>
                  <option value="Linked List">Linked List</option>
                  <option value="Trees & BST">Trees & BST</option>
                  <option value="Graphs & BFS/DFS">Graphs & BFS/DFS</option>
                  <option value="Dynamic Programming">Dynamic Programming</option>
                  <option value="Bit Manipulation & Math">Bit Manipulation & Math</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">Tags (comma-separated)</label>
                <input
                  type="text"
                  value={tagsText}
                  onChange={(e) => setTagsText(e.target.value)}
                  placeholder="Array, Hash Table, Two Pointers"
                  className="w-full px-3 py-2 rounded-lg border dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Problem Description</label>
              <textarea
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Write clear problem statement instructions..."
                className="w-full p-3 rounded-lg border dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-xs text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-purple-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Constraints (one per line)</label>
              <textarea
                rows={2}
                value={constraintsText}
                onChange={(e) => setConstraintsText(e.target.value)}
                placeholder="1 <= nums.length <= 10^4"
                className="w-full p-3 rounded-lg border dark:border-gray-700 bg-gray-50 dark:bg-gray-900 font-mono text-xs text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-purple-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Section 2: Multi-Language Starter Codes */}
          <div className="bg-white dark:bg-[#181a26] border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-2 flex items-center gap-2">
              <FaCode className="text-purple-600" /> 2. Multi-Language Starter Code Signatures
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
              <div>
                <label className="block font-sans font-semibold text-gray-700 dark:text-gray-300 mb-1">Java Solution Signature</label>
                <textarea
                  rows={4}
                  value={javaStarter}
                  onChange={(e) => setJavaStarter(e.target.value)}
                  className="w-full p-2.5 rounded-lg border dark:border-gray-700 bg-gray-900 text-gray-100 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-sans font-semibold text-gray-700 dark:text-gray-300 mb-1">Python Solution Signature</label>
                <textarea
                  rows={4}
                  value={pythonStarter}
                  onChange={(e) => setPythonStarter(e.target.value)}
                  className="w-full p-2.5 rounded-lg border dark:border-gray-700 bg-gray-900 text-gray-100 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-sans font-semibold text-gray-700 dark:text-gray-300 mb-1">C++ Solution Signature</label>
                <textarea
                  rows={4}
                  value={cppStarter}
                  onChange={(e) => setCppStarter(e.target.value)}
                  className="w-full p-2.5 rounded-lg border dark:border-gray-700 bg-gray-900 text-gray-100 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-sans font-semibold text-gray-700 dark:text-gray-300 mb-1">JavaScript Solution Signature</label>
                <textarea
                  rows={4}
                  value={jsStarter}
                  onChange={(e) => setJsStarter(e.target.value)}
                  className="w-full p-2.5 rounded-lg border dark:border-gray-700 bg-gray-900 text-gray-100 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Test Cases Builder */}
          <div className="bg-white dark:bg-[#181a26] border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-2">
              <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <FaVial className="text-purple-600" /> 3. Test Cases Suite
              </h2>
              <button
                type="button"
                onClick={handleAddTestCase}
                className="flex items-center gap-1.5 px-3 py-1 text-xs font-semibold bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition"
              >
                <FaPlus /> Add Test Case
              </button>
            </div>

            <div className="space-y-3">
              {testCases.map((tc, idx) => (
                <div
                  key={tc.id}
                  className="p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl space-y-3 text-xs"
                >
                  <div className="flex items-center justify-between font-bold text-gray-700 dark:text-gray-300">
                    <span>Test Case #{idx + 1}</span>
                    {testCases.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveTestCase(tc.id)}
                        className="text-gray-400 hover:text-red-500 transition"
                        title="Remove Test Case"
                      >
                        <FaTrash />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono">
                    <div>
                      <label className="block text-[11px] font-sans font-semibold text-gray-600 dark:text-gray-400 mb-1">
                        Input JSON object (e.g. &#123;"nums": [2, 7], "target": 9&#125;)
                      </label>
                      <input
                        type="text"
                        required
                        value={tc.inputString}
                        onChange={(e) => handleTestCaseChange(tc.id, 'inputString', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-sans font-semibold text-gray-600 dark:text-gray-400 mb-1">
                        Expected Output (e.g. 9 or [0, 1])
                      </label>
                      <input
                        type="text"
                        required
                        value={tc.expectedOutput}
                        onChange={(e) => handleTestCaseChange(tc.id, 'expectedOutput', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-purple-500 focus:outline-none font-bold text-green-600 dark:text-green-400"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 4: Solution Approach Hint */}
          <div className="bg-white dark:bg-[#181a26] border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm space-y-3 text-xs">
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <FaLightbulb className="text-purple-600" /> 4. Solution Hint (Optional)
            </h2>
            <textarea
              rows={3}
              value={solutionHint}
              onChange={(e) => setSolutionHint(e.target.value)}
              placeholder="Provide solution approach tips or algorithmic complexity guidance..."
              className="w-full p-3 rounded-lg border dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-purple-500 focus:outline-none"
            />
          </div>

          {/* Submit */}
          <div className="flex justify-end gap-3 pt-2">
            <NavLink to="/practice">
              <button
                type="button"
                className="px-5 py-2.5 text-xs font-semibold text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-xl transition"
              >
                Cancel
              </button>
            </NavLink>
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-xl shadow-lg transition active:scale-95 disabled:opacity-50"
            >
              {submitting ? 'Publishing Problem...' : 'Publish Custom Problem'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CustomProblemStudio;
