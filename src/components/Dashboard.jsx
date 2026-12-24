import React, { useEffect, useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { NavLink } from 'react-router-dom';
import axios from 'axios';
import {
  FaCamera,
  FaSpinner,
  FaUserEdit,
  FaCheck,
  FaTrophy,
  FaFire,
  FaCode,
  FaCheckCircle,
  FaTimesCircle,
  FaChartLine,
} from 'react-icons/fa';

import { API_BASE_URL } from '../config';

const Dashboard = () => {
  const { user, token, updateProfile } = useAuth();
  const [stats, setStats] = useState({
    totalSubmissions: 0,
    acceptedSubmissions: 0,
    solvedProblemCount: 0,
    accuracy: 0,
    langCounts: {},
    recentSubmissions: [],
  });
  const [loadingStats, setLoadingStats] = useState(true);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('');

  const fileInputRef = useRef(null);

  useEffect(() => {
    const fetchStats = async () => {
      if (!token) return;
      try {
        const res = await axios.get(`${API_BASE_URL}/api/submissions/stats`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setStats(res.data);
      } catch (err) {
        console.error('Error fetching submission stats:', err);
      } finally {
        setLoadingStats(false);
      }
    };

    fetchStats();
  }, [token]);

  // Compress & Resize Image to 300x300 for fast, lightweight storage
  const compressImage = (file, callback) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxDim = 300;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxDim) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          }
        } else {
          if (height > maxDim) {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        const compressedBase64 = canvas.toDataURL('image/jpeg', 0.85);
        callback(compressedBase64);
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingImage(true);
    setUploadStatus('');

    compressImage(file, async (compressedBase64) => {
      const res = await updateProfile({ avatar: compressedBase64 });
      setUploadingImage(false);

      if (res.success) {
        setUploadStatus('Profile picture updated successfully!');
        setTimeout(() => setUploadStatus(''), 3000);
      } else {
        setUploadStatus(res.error || 'Failed to update image.');
      }
    });
  };

  const initial = (user?.fullName || user?.username || 'U').charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0f1117] text-gray-900 dark:text-gray-100 p-4 sm:p-6 transition-colors duration-300 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col lg:grid lg:grid-cols-[38.2%_61.8%] gap-6">

        {/* Left Profile Glass Card */}
        <div className="glass-card rounded-3xl p-6 w-full shadow-xl border border-gray-200 dark:border-gray-800 flex flex-col justify-between">
          <div className="flex flex-col items-center text-center">
            
            {/* Avatar Container with Camera Overlay */}
            <div className="relative group mb-4">
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt="Profile Avatar"
                  className="w-28 h-28 rounded-full object-cover border-4 border-purple-500 shadow-xl"
                />
              ) : (
                <div className="w-28 h-28 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-4xl font-black flex items-center justify-center border-4 border-purple-500 shadow-xl">
                  {initial}
                </div>
              )}

              {/* Camera Icon Overlay */}
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadingImage}
                className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition duration-200 shadow-lg cursor-pointer backdrop-blur-xs"
                title="Upload New Profile Image"
              >
                {uploadingImage ? <FaSpinner className="animate-spin text-2xl" /> : <FaCamera className="text-2xl" />}
              </button>

              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
              />
            </div>

            {uploadStatus && (
              <p className={`text-xs mb-2 font-bold ${uploadStatus.includes('successfully') ? 'text-green-500' : 'text-red-500'}`}>
                {uploadStatus}
              </p>
            )}

            <h2 className="text-xl font-black text-gray-900 dark:text-white">
              {user?.fullName || user?.username || "Developer"}
            </h2>
            <p className="text-xs font-semibold text-purple-600 dark:text-purple-400 mt-0.5">
              @{user?.username || 'username'}
            </p>
            <p className="text-xs text-gray-400 mt-1">{user?.email}</p>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadingImage}
                className="px-3.5 py-2 text-xs bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-extrabold rounded-xl shadow-md transition flex items-center gap-1.5 active:scale-95 disabled:opacity-50"
              >
                <FaCamera /> {uploadingImage ? 'Uploading...' : 'Upload Photo'}
              </button>

              <NavLink to="/profile">
                <button className="px-3.5 py-2 text-xs bg-purple-100 dark:bg-purple-950/80 text-purple-700 dark:text-purple-300 font-extrabold rounded-xl shadow hover:bg-purple-200 dark:hover:bg-purple-900 transition flex items-center gap-1.5 border border-purple-300 dark:border-purple-800">
                  <FaUserEdit /> Edit
                </button>
              </NavLink>
            </div>
          </div>

          <div className="mt-6 text-xs text-gray-600 dark:text-gray-300 border-t border-gray-200/60 dark:border-gray-800/60 pt-4">
            <h3 className="font-extrabold mb-3 text-gray-900 dark:text-white uppercase tracking-wider text-[10px] flex items-center gap-1.5">
              <FaCode className="text-purple-600" /> Languages Solved
            </h3>
            {Object.keys(stats.langCounts).length === 0 ? (
              <p className="text-xs text-gray-400 italic">No solved problems recorded yet.</p>
            ) : (
              <div className="space-y-2">
                {Object.entries(stats.langCounts).map(([lang, count]) => (
                  <div key={lang} className="space-y-1">
                    <div className="flex justify-between font-bold text-xs">
                      <span className="capitalize">{lang}</span>
                      <span className="text-purple-600 dark:text-purple-400">{count} solved</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full"
                        style={{ width: `${Math.min(100, (count / Math.max(1, stats.totalSolved)) * 100)}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Dashboard Analytics Grid */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Card 1: Total Problems Solved */}
          <div className="glass-card p-6 rounded-3xl shadow-xl border border-gray-200 dark:border-gray-800 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-purple-600 dark:text-purple-400 block mb-1">
                Total Solved
              </span>
              <p className="text-4xl font-black gradient-text">
                {loadingStats ? "..." : stats.totalSolved}
              </p>
              <p className="text-[11px] text-gray-400 mt-1 font-semibold">Live data from MongoDB</p>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-purple-100 dark:bg-purple-950/80 text-purple-600 dark:text-purple-300 text-2xl font-bold flex items-center justify-center shadow-md">
              <FaTrophy />
            </div>
          </div>

          {/* Card 2: Recent Activity Submissions */}
          <div className="glass-card p-6 rounded-3xl shadow-xl border border-gray-200 dark:border-gray-800 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-green-600 dark:text-green-400 block mb-1">
                Submission Activity
              </span>
              <p className="text-4xl font-black text-green-500">
                {stats.recentSubmissions.length}
              </p>
              <p className="text-[11px] text-gray-400 mt-1 font-semibold">Recorded evaluated submissions</p>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-green-100 dark:bg-green-950/80 text-green-600 dark:text-green-300 text-2xl font-bold flex items-center justify-center shadow-md">
              <FaChartLine />
            </div>
          </div>

          {/* Card 3: Problems Solved by Difficulty Breakdown */}
          <div className="glass-card p-6 rounded-3xl shadow-xl border border-gray-200 dark:border-gray-800 col-span-1 md:col-span-2 space-y-4">
            <h3 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
              <FaFire className="text-orange-500" /> Problems Solved by Difficulty
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-sans">
              <div className="glass-card bg-blue-50/50 dark:bg-blue-950/30 p-4 rounded-2xl border border-blue-200 dark:border-blue-800 text-center">
                <p className="text-blue-500 text-[10px] uppercase font-black tracking-wider">Easy</p>
                <p className="text-3xl font-black text-blue-600 dark:text-blue-400 mt-1">{stats.easyCount}</p>
              </div>

              <div className="glass-card bg-yellow-50/50 dark:bg-yellow-950/30 p-4 rounded-2xl border border-yellow-200 dark:border-yellow-800 text-center">
                <p className="text-yellow-600 dark:text-yellow-400 text-[10px] uppercase font-black tracking-wider">Medium</p>
                <p className="text-3xl font-black text-yellow-600 dark:text-yellow-400 mt-1">{stats.mediumCount}</p>
              </div>

              <div className="glass-card bg-red-50/50 dark:bg-red-950/30 p-4 rounded-2xl border border-red-200 dark:border-red-800 text-center">
                <p className="text-red-500 text-[10px] uppercase font-black tracking-wider">Hard</p>
                <p className="text-3xl font-black text-red-600 dark:text-red-400 mt-1">{stats.hardCount}</p>
              </div>
            </div>
          </div>

          {/* Card 4: Recent Submissions History Table */}
          <div className="glass-card p-6 rounded-3xl shadow-xl border border-gray-200 dark:border-gray-800 col-span-1 md:col-span-2">
            <h3 className="text-base font-extrabold text-gray-900 dark:text-white mb-4">Recent Submissions History</h3>
            {stats.recentSubmissions.length === 0 ? (
              <p className="text-xs text-gray-400 italic py-6 text-center">
                No submissions recorded yet. Solve problems under Practice to view history!
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-gray-200 dark:border-gray-800 text-gray-500 dark:text-gray-400 font-extrabold uppercase tracking-wider">
                    <tr>
                      <th className="py-3 px-3">Problem</th>
                      <th className="py-3 px-3">Difficulty</th>
                      <th className="py-3 px-3">Status</th>
                      <th className="py-3 px-3">Language</th>
                      <th className="py-3 px-3 text-right">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800/80">
                    {stats.recentSubmissions.map((sub) => (
                      <tr key={sub._id} className="hover:bg-purple-50/40 dark:hover:bg-gray-800/40 transition">
                        <td className="py-3 px-3 font-bold text-gray-900 dark:text-gray-100">{sub.problemTitle}</td>
                        <td className="py-3 px-3">
                          <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-extrabold ${
                            sub.difficulty === 'Easy' ? 'bg-blue-100 text-blue-700 dark:bg-blue-950/80 dark:text-blue-300' :
                            sub.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950/80 dark:text-yellow-300' :
                            'bg-red-100 text-red-700 dark:bg-red-950/80 dark:text-red-300'
                          }`}>
                            {sub.difficulty}
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          <span className={`font-extrabold flex items-center gap-1 ${
                            sub.status === 'Accepted' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                          }`}>
                            {sub.status === 'Accepted' ? <FaCheckCircle className="text-green-500" /> : <FaTimesCircle className="text-red-500" />}
                            {sub.status}
                          </span>
                        </td>
                        <td className="py-3 px-3 uppercase text-[10px] font-bold text-gray-500 dark:text-gray-400">{sub.language}</td>
                        <td className="py-3 px-3 text-right text-[11px] text-gray-400">{new Date(sub.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
