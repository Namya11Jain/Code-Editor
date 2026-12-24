import React, { useState, useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { FaMoon, FaBars, FaTimes, FaSun, FaLaptopCode, FaUserCircle, FaSignOutAlt, FaTachometerAlt } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';

import logoDark from '../../assets/CodeMaster.png';
import logoLight from '../../assets/CodeMasterW.png';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef();

  const { user, logout } = useAuth();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const toggleTheme = () => setDarkMode(!darkMode);

  const renderAvatar = () => {
    if (user?.avatar) {
      return (
        <img
          src={user.avatar}
          alt="User Avatar"
          className="w-9 h-9 rounded-full object-cover border-2 border-indigo-500 shadow-md hover:scale-105 transition"
        />
      );
    }
    const initial = (user?.fullName || user?.username || 'U').charAt(0).toUpperCase();
    return (
      <div className="w-9 h-9 rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 text-white font-extrabold flex items-center justify-center cursor-pointer shadow-md hover:scale-105 transition">
        {initial}
      </div>
    );
  };

  return (
    <div className="sticky top-0 z-50 backdrop-blur-xl bg-white/90 dark:bg-[#0d0e15]/90 border-b border-slate-200/80 dark:border-purple-500/15 shadow-sm transition-all duration-300 font-sans">
      {/* Main Top Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        
        {/* Left: Mobile Hamburger & Desktop Links */}
        <div className="flex items-center gap-6">
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-xl text-slate-700 dark:text-slate-200 hover:text-indigo-600 transition p-1"
            >
              {isMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>

          <div className="hidden md:flex items-center gap-6 text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            {/* Courses Dropdown */}
            <div className="relative group cursor-pointer py-1">
              <NavLink to="/courses" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition flex items-center gap-1">
                Courses
              </NavLink>
              <div className="absolute top-8 left-0 hidden group-hover:block glass-card bg-white dark:bg-[#141622] shadow-2xl rounded-2xl z-50 min-w-[200px] p-2 border border-slate-200 dark:border-slate-800">
                <ul className="text-xs text-slate-800 dark:text-slate-200 space-y-1 font-semibold">
                  <li>
                    <NavLink to="/dsa-course/array" className="block hover:bg-indigo-50 dark:hover:bg-indigo-950/50 px-3 py-2 rounded-xl transition">
                      DSA Masterclass
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/web-development/html" className="block hover:bg-indigo-50 dark:hover:bg-indigo-950/50 px-3 py-2 rounded-xl transition">
                      Fullstack Web Dev
                    </NavLink>
                  </li>
                </ul>
              </div>
            </div>

            {/* Tutorials Dropdown */}
            <div className="relative group cursor-pointer py-1">
              <span className="hover:text-indigo-600 dark:hover:text-indigo-400 transition flex items-center gap-1">
                Tutorials
              </span>
              <div className="absolute top-8 left-0 hidden group-hover:block glass-card bg-white dark:bg-[#141622] shadow-2xl rounded-2xl z-50 min-w-[180px] p-2 border border-slate-200 dark:border-slate-800">
                <ul className="text-xs text-slate-800 dark:text-slate-200 space-y-1 font-semibold">
                  <li><NavLink to="/cpp/basics/intro" className="block hover:bg-indigo-50 dark:hover:bg-indigo-950/50 px-3 py-1.5 rounded-xl">C++ Language</NavLink></li>
                  <li><NavLink to="/python/basics/intro" className="block hover:bg-indigo-50 dark:hover:bg-indigo-950/50 px-3 py-1.5 rounded-xl">Python 3</NavLink></li>
                  <li><NavLink to="/java/basics/intro" className="block hover:bg-indigo-50 dark:hover:bg-indigo-950/50 px-3 py-1.5 rounded-xl">Java Standard</NavLink></li>
                  <li><NavLink to="/javascript/basics/intro" className="block hover:bg-indigo-50 dark:hover:bg-indigo-950/50 px-3 py-1.5 rounded-xl">JavaScript Modern</NavLink></li>
                  <li><NavLink to="/c/basics/intro" className="block hover:bg-indigo-50 dark:hover:bg-indigo-950/50 px-3 py-1.5 rounded-xl">C Programming</NavLink></li>
                </ul>
              </div>
            </div>

            <NavLink to="/playground" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition py-1">
              Playground
            </NavLink>

            <NavLink
              to="/collaborate"
              className="px-3.5 py-1.5 bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 rounded-full font-bold transition hover:bg-indigo-100 dark:hover:bg-indigo-900 flex items-center gap-1.5 shadow-xs border border-indigo-200 dark:border-indigo-800/80"
            >
              <FaLaptopCode className="text-xs text-indigo-600 dark:text-indigo-400" /> Collaborate
            </NavLink>

            <NavLink to="/practice" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition py-1">
              Practice
            </NavLink>
          </div>
        </div>

        {/* Center Logo */}
        <div className="absolute left-1/2 transform -translate-x-1/2">
          <NavLink to="/" className="flex items-center gap-2 group">
            <img src={darkMode ? logoLight : logoDark} alt="CodeMaster" className="h-9 object-contain group-hover:scale-105 transition" />
          </NavLink>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            {darkMode ? <FaSun className="text-amber-400 text-base" /> : <FaMoon className="text-indigo-600 text-base" />}
          </button>

          {user ? (
            <div className="relative" ref={dropdownRef}>
              <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="focus:outline-none">
                {renderAvatar()}
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-52 glass-card bg-white dark:bg-[#141622] rounded-2xl shadow-2xl z-50 py-2 border border-slate-200 dark:border-slate-800">
                  <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800">
                    <p className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                      {user.fullName || user.username}
                    </p>
                    <p className="text-[11px] text-indigo-600 dark:text-indigo-400 truncate">
                      @{user.username}
                    </p>
                  </div>
                  <NavLink
                    to="/dashboard"
                    onClick={() => setIsDropdownOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-xs font-semibold text-slate-700 dark:text-slate-200 transition"
                  >
                    <FaTachometerAlt /> Dashboard
                  </NavLink>
                  <NavLink
                    to="/profile"
                    onClick={() => setIsDropdownOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-xs font-semibold text-slate-700 dark:text-slate-200 transition"
                  >
                    <FaUserCircle /> Profile Settings
                  </NavLink>
                  <button
                    onClick={() => {
                      setIsDropdownOpen(false);
                      logout();
                    }}
                    className="w-full text-left flex items-center gap-2 px-4 py-2 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-xs text-rose-600 dark:text-rose-400 font-bold transition"
                  >
                    <FaSignOutAlt /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <NavLink
              to="/sign-in"
              className="bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-700 hover:to-purple-700 text-white px-5 py-2 rounded-xl text-xs font-bold shadow-md shadow-indigo-500/20 transition active:scale-95"
            >
              Sign In
            </NavLink>
          )}
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="md:hidden px-6 py-4 bg-white/95 dark:bg-[#0d0e15]/95 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 space-y-4">
          <div>
            <span className="text-indigo-600 dark:text-indigo-400 uppercase tracking-wider text-[10px]">Courses</span>
            <ul className="pl-2 mt-1 space-y-2">
              <li><NavLink to="/dsa-course/array" className="block hover:text-indigo-600">DSA Course</NavLink></li>
              <li><NavLink to="/web-development/html" className="block hover:text-indigo-600">Web Development</NavLink></li>
            </ul>
          </div>
          <div>
            <span className="text-indigo-600 dark:text-indigo-400 uppercase tracking-wider text-[10px]">Tutorials</span>
            <ul className="pl-2 mt-1 space-y-1.5 font-semibold">
              <li><NavLink to="/cpp/basics/intro">C++</NavLink></li>
              <li><NavLink to="/python/basics/intro">Python</NavLink></li>
              <li><NavLink to="/java/basics/intro">Java</NavLink></li>
              <li><NavLink to="/javascript/basics/intro">JavaScript</NavLink></li>
              <li><NavLink to="/c/basics/intro">C</NavLink></li>
            </ul>
          </div>
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
            <NavLink to="/playground" className="hover:text-indigo-600">Playground</NavLink>
            <NavLink to="/collaborate" className="text-indigo-600">Collaborate</NavLink>
            <NavLink to="/practice" className="hover:text-indigo-600">Practice</NavLink>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
