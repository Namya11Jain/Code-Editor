import React, { useState, useEffect } from "react";
import { FaGithub, FaLinkedin, FaTwitter, FaDiscord, FaChevronUp, FaLaptopCode } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import logoDark from '../../assets/CodeMaster.png';
import logoLight from '../../assets/CodeMasterW.png';

const Footer = () => {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="backdrop-blur-xl bg-slate-50/90 dark:bg-[#0d0e15]/90 border-t border-slate-200/80 dark:border-purple-500/15 text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Column 1: Brand & Logo */}
          <div className="space-y-4">
            <NavLink to="/" className="inline-block">
              <img src={isDark ? logoLight : logoDark} alt="CodeMaster" className="h-9 object-contain hover:scale-105 transition" />
            </NavLink>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
              Next-generation competitive coding platform with multi-language compilation, WebSockets real-time pair programming, and 100+ algorithmic challenges.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-600 transition shadow-xs"
                title="GitHub"
              >
                <FaGithub className="text-sm" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 transition shadow-xs"
                title="LinkedIn"
              >
                <FaLinkedin className="text-sm" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-sky-500 hover:text-white dark:hover:bg-sky-500 transition shadow-xs"
                title="Twitter"
              >
                <FaTwitter className="text-sm" />
              </a>
              <a
                href="https://discord.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-600 transition shadow-xs"
                title="Discord Community"
              >
                <FaDiscord className="text-sm" />
              </a>
            </div>
          </div>

          {/* Column 2: Platform Modules */}
          <div className="space-y-3 text-xs">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Platform Modules
            </h3>
            <ul className="space-y-2 font-semibold text-slate-700 dark:text-slate-300">
              <li>
                <NavLink to="/practice" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
                  Practice (100+ Problems)
                </NavLink>
              </li>
              <li>
                <NavLink to="/collaborate" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition flex items-center gap-1.5">
                  <FaLaptopCode className="text-indigo-600 dark:text-indigo-400" /> Live Collaboration
                </NavLink>
              </li>
              <li>
                <NavLink to="/playground" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
                  Multi-Language Playground
                </NavLink>
              </li>
              <li>
                <NavLink to="/practice/create-problem" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
                  Custom Problem Studio
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Column 3: Learning Paths */}
          <div className="space-y-3 text-xs">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Tutorials & Courses
            </h3>
            <ul className="space-y-2 font-semibold text-slate-700 dark:text-slate-300">
              <li>
                <NavLink to="/dsa-course/array" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
                  DSA Course Masterclass
                </NavLink>
              </li>
              <li>
                <NavLink to="/web-development/html" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
                  Web Development Track
                </NavLink>
              </li>
              <li>
                <NavLink to="/java/basics/intro" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
                  Java Programming
                </NavLink>
              </li>
              <li>
                <NavLink to="/python/basics/intro" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
                  Python 3 Tutorial
                </NavLink>
              </li>
              <li>
                <NavLink to="/cpp/basics/intro" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
                  C++ Systems & OOPs
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Column 4: Account & Community */}
          <div className="space-y-3 text-xs">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Developer Account
            </h3>
            <ul className="space-y-2 font-semibold text-slate-700 dark:text-slate-300">
              <li>
                <NavLink to="/dashboard" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
                  Dashboard Analytics
                </NavLink>
              </li>
              <li>
                <NavLink to="/profile" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
                  Profile Settings
                </NavLink>
              </li>
              <li>
                <NavLink to="/sign-in" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
                  Sign In / Register
                </NavLink>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} CodeMaster. All rights reserved.</p>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-600 transition shadow-xs flex items-center gap-1.5 text-xs font-bold"
            title="Scroll to top"
          >
            <FaChevronUp /> Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
