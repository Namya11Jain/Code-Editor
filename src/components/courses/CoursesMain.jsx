import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaGraduationCap, FaLaptopCode, FaCode, FaChevronRight, FaBookReader, FaStar } from 'react-icons/fa';

const CoursesMain = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0f1117] text-gray-900 dark:text-gray-100 p-6 sm:p-8 transition-colors duration-300 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Course Hub Hero Banner */}
        <div className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-indigo-900 to-black text-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-purple-500/20">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs font-extrabold uppercase tracking-wider text-purple-200 shadow-sm">
              <FaGraduationCap className="text-purple-300" /> Interactive Learning Paths
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Explore Our <span className="gradient-text">Courses</span>
            </h1>
            <p className="text-purple-200/90 text-sm sm:text-base leading-relaxed font-medium">
              Structured curriculums for Data Structures, Algorithms, Web Development, and Object-Oriented System Design.
            </p>
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* DSA Course */}
          <NavLink
            to="/dsa-course/array"
            className="glass-card rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-800 hover:border-purple-500/40 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
          >
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] uppercase font-extrabold px-3 py-1 rounded-full text-white bg-gradient-to-r from-purple-600 to-indigo-600 shadow-sm">
                  DSA Mastery
                </span>
                <span className="text-xs font-bold text-yellow-500 flex items-center gap-1">
                  <FaStar /> 4.9
                </span>
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition">
                Data Structures & Algorithms
              </h2>
              <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed font-medium mb-6">
                Learn core data structures and algorithms with hands-on practice problems, complexity guides, and interactive visualizers.
              </p>
            </div>
            <div className="text-xs font-extrabold text-purple-600 dark:text-purple-400 flex items-center gap-1 group-hover:translate-x-1 transition">
              Start Course <FaChevronRight className="text-[10px]" />
            </div>
          </NavLink>

          {/* Web Development */}
          <NavLink
            to="/web-development/html"
            className="glass-card rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-800 hover:border-purple-500/40 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
          >
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] uppercase font-extrabold px-3 py-1 rounded-full text-white bg-gradient-to-r from-blue-600 to-indigo-600 shadow-sm">
                  Fullstack WebDev
                </span>
                <span className="text-xs font-bold text-yellow-500 flex items-center gap-1">
                  <FaStar /> 4.8
                </span>
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition">
                Web Development Masterclass
              </h2>
              <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed font-medium mb-6">
                Master HTML5, CSS3, JavaScript ES6+, React, Node.js, and modern full-stack web application architectures.
              </p>
            </div>
            <div className="text-xs font-extrabold text-purple-600 dark:text-purple-400 flex items-center gap-1 group-hover:translate-x-1 transition">
              Start Course <FaChevronRight className="text-[10px]" />
            </div>
          </NavLink>

          {/* Programming Languages Hub */}
          <NavLink
            to="/java/basics/intro"
            className="glass-card rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-800 hover:border-purple-500/40 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
          >
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] uppercase font-extrabold px-3 py-1 rounded-full text-white bg-gradient-to-r from-pink-600 to-purple-600 shadow-sm">
                  Language Tutorials
                </span>
                <span className="text-xs font-bold text-yellow-500 flex items-center gap-1">
                  <FaStar /> 5.0
                </span>
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition">
                Java, Python, C++, C & JS
              </h2>
              <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed font-medium mb-6">
                Deep-dive into language fundamentals, variables, control flow, functions, OOPs, classes, and inheritance.
              </p>
            </div>
            <div className="text-xs font-extrabold text-purple-600 dark:text-purple-400 flex items-center gap-1 group-hover:translate-x-1 transition">
              Start Learning <FaChevronRight className="text-[10px]" />
            </div>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default CoursesMain;
