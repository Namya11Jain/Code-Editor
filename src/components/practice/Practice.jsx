import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { PROBLEMS_DATA } from '../../data/problemsData';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import { API_BASE_URL } from '../../config';
import {
  FaSearch,
  FaCheckCircle,
  FaCode,
  FaFilter,
  FaCheck,
  FaPlus,
  FaUserEdit,
  FaTrophy,
  FaFire,
  FaLaptopCode,
  FaChevronRight,
  FaLayerGroup,
} from 'react-icons/fa';

const Practice = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [solvedProblemIds, setSolvedProblemIds] = useState(new Set());
  const [customProblems, setCustomProblems] = useState([]);

  const { token, user } = useAuth();

  useEffect(() => {
    const fetchUserStats = async () => {
      if (!token) return;
      try {
        const res = await axios.get(`${API_BASE_URL}/api/submissions/stats`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const rec = res.data.recentSubmissions || [];
        const acceptedSet = new Set(
          rec.filter((s) => s.status === 'Accepted').map((s) => s.problemId)
        );
        setSolvedProblemIds(acceptedSet);
      } catch (err) {
        console.error('Error fetching user solved stats:', err);
      }
    };

    const fetchCustomProblems = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/custom-problems`);
        setCustomProblems(res.data.problems || []);
      } catch (err) {
        console.error('Error fetching custom problems:', err);
      }
    };

    fetchUserStats();
    fetchCustomProblems();
  }, [token]);

  const allProblems = [
    ...PROBLEMS_DATA,
    ...customProblems.map((cp) => ({
      id: cp.slug,
      title: cp.title,
      difficulty: cp.difficulty,
      category: cp.category,
      acceptance: '85.0%',
      tags: cp.tags || [cp.category],
      isCustom: true,
      creatorName: cp.creatorName,
      starterCodes: cp.starterCodes || {},
      testCases: cp.testCases || [],
      description: cp.description,
      constraints: cp.constraints || [],
      solutionHint: cp.solutionHint || '',
    })),
  ];

  const categories = [
    'All',
    'Arrays & Hashing',
    'Two Pointers',
    'Sliding Window',
    'Stack & Queues',
    'Binary Search',
    'Linked List',
    'Trees & BST',
    'Graphs & BFS/DFS',
    'Dynamic Programming',
    'Bit Manipulation & Math',
  ];

  const filteredProblems = allProblems.filter((problem) => {
    const matchesSearch =
      problem.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      problem.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesDiff =
      selectedDifficulty === 'All' || problem.difficulty === selectedDifficulty;
    const matchesCat =
      selectedCategory === 'All' || problem.category === selectedCategory;

    return matchesSearch && matchesDiff && matchesCat;
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0f1117] text-gray-900 dark:text-gray-100 p-4 sm:p-6 transition-colors duration-300 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Modern Mesh Gradient Hero */}
        <div className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-indigo-900 to-black text-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-purple-500/20">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs font-extrabold uppercase tracking-wider text-purple-200 shadow-sm">
                <FaFire className="text-orange-400" /> 100+ Algorithmic Challenges
              </div>
              <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight">
                Practice <span className="gradient-text">Hub</span>
              </h1>
              <p className="text-purple-200/90 text-sm sm:text-base leading-relaxed">
                Level up your software engineering skills with multi-language execution, multi-testcase evaluation, dynamic edge case verification, and community solutions.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              {user && (
                <NavLink to="/practice/create-problem" className="w-full sm:w-auto">
                  <button className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white font-extrabold text-xs rounded-2xl shadow-xl hover:shadow-purple-500/30 transition active:scale-95 flex items-center justify-center gap-2">
                    <FaPlus /> Create Custom Problem
                  </button>
                </NavLink>
              )}

              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl text-center min-w-[160px] shadow-lg">
                <span className="block text-3xl font-black text-white">
                  {solvedProblemIds.size} <span className="text-lg text-purple-300 font-bold">/ {allProblems.length}</span>
                </span>
                <span className="text-[10px] font-bold text-purple-200 uppercase tracking-widest mt-1 block">
                  Solved by You
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Search & Filters Bar */}
        <div className="glass-card p-4 rounded-2xl shadow-md border border-gray-200 dark:border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative w-full md:w-96">
            <FaSearch className="absolute left-4 top-3.5 text-gray-400 text-sm" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search problems, topics, or keywords..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-700/60 rounded-xl text-xs text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Difficulty Filter */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto">
            {['All', 'Easy', 'Medium', 'Hard'].map((diff) => (
              <button
                key={diff}
                onClick={() => setSelectedDifficulty(diff)}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold transition active:scale-95 ${
                  selectedDifficulty === diff
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-500/20'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto py-1 text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl font-bold whitespace-nowrap transition active:scale-95 ${
                selectedCategory === cat
                  ? 'bg-purple-600 text-white shadow-md shadow-purple-500/25'
                  : 'glass-card bg-white dark:bg-[#181a26] text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-800 hover:border-purple-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Problem Cards Table View */}
        <div className="glass-card border border-gray-200 dark:border-gray-800 rounded-2xl shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-100/70 dark:bg-[#141622]/80 border-b border-gray-200 dark:border-gray-800 text-gray-500 dark:text-gray-400 font-extrabold uppercase tracking-wider">
                <tr>
                  <th className="py-4 px-5 w-14 text-center">Status</th>
                  <th className="py-4 px-5">Title</th>
                  <th className="py-4 px-5">Category</th>
                  <th className="py-4 px-5">Difficulty</th>
                  <th className="py-4 px-5">Acceptance</th>
                  <th className="py-4 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800/80">
                {filteredProblems.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-16 text-center text-gray-400 italic">
                      No problems match your selected filters.
                    </td>
                  </tr>
                ) : (
                  filteredProblems.map((prob) => {
                    const isSolved = solvedProblemIds.has(prob.id);
                    return (
                      <tr
                        key={prob.id}
                        className="hover:bg-purple-50/60 dark:hover:bg-purple-950/20 transition-all duration-200 group"
                      >
                        <td className="py-4 px-5 text-center">
                          {isSolved ? (
                            <FaCheckCircle className="text-green-500 text-base mx-auto" title="Solved" />
                          ) : (
                            <span className="w-2.5 h-2.5 rounded-full bg-gray-300 dark:bg-gray-700 inline-block group-hover:bg-purple-400"></span>
                          )}
                        </td>
                        <td className="py-4 px-5">
                          <NavLink
                            to={`/problems/${prob.id}`}
                            className="font-extrabold text-sm text-gray-900 dark:text-gray-100 hover:text-purple-600 dark:hover:text-purple-400 transition flex items-center gap-2"
                          >
                            <span>{prob.title}</span>
                            {prob.isCustom && (
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 font-extrabold border border-purple-300 dark:border-purple-800">
                                User Created ({prob.creatorName})
                              </span>
                            )}
                          </NavLink>
                          <div className="flex gap-1.5 mt-1.5">
                            {prob.tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="text-[10px] bg-gray-100 dark:bg-gray-800/80 text-gray-500 dark:text-gray-400 px-2 py-0.5 rounded-md font-semibold"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="py-4 px-5 text-gray-600 dark:text-gray-400 font-semibold">
                          {prob.category}
                        </td>
                        <td className="py-4 px-5">
                          <span
                            className={`px-3 py-1 rounded-full font-extrabold text-[11px] shadow-sm ${
                              prob.difficulty === 'Easy'
                                ? 'bg-green-100 text-green-700 dark:bg-green-950/70 dark:text-green-300 border border-green-300 dark:border-green-800'
                                : prob.difficulty === 'Medium'
                                ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950/70 dark:text-yellow-300 border border-yellow-300 dark:border-yellow-800'
                                : 'bg-red-100 text-red-700 dark:bg-red-950/70 dark:text-red-300 border border-red-300 dark:border-red-800'
                            }`}
                          >
                            {prob.difficulty}
                          </span>
                        </td>
                        <td className="py-4 px-5 text-gray-500 dark:text-gray-400 font-mono font-semibold">
                          {prob.acceptance}
                        </td>
                        <td className="py-4 px-5 text-right">
                          <NavLink
                            to={`/problems/${prob.id}`}
                            className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-extrabold text-xs rounded-xl shadow-md transition active:scale-95 inline-flex items-center gap-1"
                          >
                            Solve <FaChevronRight className="text-[10px]" />
                          </NavLink>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Practice;
