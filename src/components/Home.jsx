import React from 'react';
import { FaSearch, FaStar, FaCode, FaLaptopCode, FaRocket, FaTerminal, FaGraduationCap, FaChevronRight } from 'react-icons/fa';
import SearchBar from './SearchBar.jsx';
import { NavLink } from 'react-router-dom';

const Home = () => {
  return (
    <div className="bg-gray-50 dark:bg-[#0f1117] min-h-screen text-gray-900 dark:text-gray-100 transition-colors duration-300 font-sans">

      {/* Modern Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-20 px-4 sm:px-6">
        {/* Glow backdrop Orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/15 dark:bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 glass-card rounded-full text-xs font-extrabold uppercase tracking-wider text-purple-700 dark:text-purple-300 shadow-sm">
            <FaRocket className="text-purple-600 dark:text-purple-400" /> Next-Gen Coding & Algorithm Platform
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight">
            Master Algorithms, Compile Live & <br />
            <span className="gradient-text">Collaborate in Real Time</span>
          </h1>

          <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-300 text-base sm:text-lg leading-relaxed font-medium">
            Execute code across 10 programming languages, solve 100+ DSA practice problems, pair-program live with WebSockets, and build custom testcases.
          </p>

          {/* Search Bar Container */}
          <div className="max-w-2xl mx-auto pt-2">
            <SearchBar />
          </div>

          {/* Quick Nav Tag Pills */}
          <div className="flex flex-wrap justify-center gap-2.5 pt-4">
            {[
              { name: '100+ Practice Problems', path: '/practice', icon: <FaCode /> },
              { name: 'Live Pair Collaboration', path: '/collaborate', icon: <FaLaptopCode /> },
              { name: 'Multi-Language Playground', path: '/playground', icon: <FaTerminal /> },
              { name: 'DSA Masterclass', path: '/dsa-course/array', icon: <FaGraduationCap /> },
            ].map((tag, i) => (
              <NavLink
                to={tag.path}
                key={i}
                className="glass-card px-4 py-2 rounded-xl text-xs font-bold text-gray-700 dark:text-gray-200 hover:text-purple-600 dark:hover:text-purple-300 hover:border-purple-400 dark:hover:border-purple-500 transition-all duration-200 flex items-center gap-2 shadow-sm hover:scale-105"
              >
                <span className="text-purple-600 dark:text-purple-400">{tag.icon}</span>
                {tag.name}
              </NavLink>
            ))}
          </div>
        </div>
      </section>

      {/* Core Platform Features Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Platform Capabilities</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Everything you need to master competitive programming</p>
          </div>
          <NavLink to="/practice" className="text-xs font-bold text-purple-600 dark:text-purple-400 hover:underline flex items-center gap-1">
            Explore Practice <FaChevronRight className="text-[10px]" />
          </NavLink>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Practice Hub',
              desc: '100+ structured LeetCode problems with testcase evaluation, runtime ms, memory MB, and community solutions.',
              path: '/practice',
              badge: '100+ Questions',
              color: 'from-purple-500 to-indigo-600',
            },
            {
              title: 'Live Pair Collaboration',
              desc: 'Create or join real-time room links powered by Socket.io WebSockets for live typing and chat.',
              path: '/collaborate',
              badge: 'WebSockets Live',
              color: 'from-blue-500 to-purple-600',
            },
            {
              title: 'Multi-Language IDE',
              desc: 'Playground supporting Java, Python, C++, C, JavaScript, TypeScript, Go, Rust, Ruby, and PHP.',
              path: '/playground',
              badge: '10 Languages',
              color: 'from-pink-500 to-purple-600',
            },
            {
              title: 'Custom Problem Studio',
              desc: 'Design, build, and publish custom coding problems with testcases directly into MongoDB.',
              path: '/practice/create-problem',
              badge: 'MongoDB Studio',
              color: 'from-emerald-500 to-teal-600',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-800 hover:border-purple-500/40 dark:hover:border-purple-500/40 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
            >
              <div>
                <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full text-white bg-gradient-to-r ${item.color} shadow-sm inline-block mb-3`}>
                  {item.badge}
                </span>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed mb-6 font-medium">
                  {item.desc}
                </p>
              </div>

              <NavLink
                to={item.path}
                className="text-xs font-extrabold text-purple-600 dark:text-purple-400 hover:text-purple-800 dark:hover:text-purple-300 transition flex items-center gap-1 group-hover:translate-x-1"
              >
                Launch Module <FaChevronRight className="text-[10px]" />
              </NavLink>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Tutorials & Curriculums</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Structured learning paths from basics to advanced OOPs</p>
          </div>
          <NavLink to="/courses" className="text-xs font-bold text-purple-600 dark:text-purple-400 hover:underline flex items-center gap-1">
            View All Courses <FaChevronRight className="text-[10px]" />
          </NavLink>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: 'Data Structures & Algorithms',
              desc: 'Master Array, Hashing, Two Pointers, Trees, Graphs, and Dynamic Programming.',
              path: '/dsa-course/array',
              tag: 'DSA',
            },
            {
              title: 'Fullstack Web Development',
              desc: 'Build modern responsive UIs with HTML, CSS, JavaScript, React, and Node.js.',
              path: '/web-development/html',
              tag: 'WebDev',
            },
            {
              title: 'Java Programming',
              desc: 'Core syntax, Object-Oriented Programming (OOPs), and system design principles.',
              path: '/java/basics/intro',
              tag: 'Java',
            },
            {
              title: 'Python 3 Masterclass',
              desc: 'Pythonic code, functions, data structures, and script automation.',
              path: '/python/basics/intro',
              tag: 'Python',
            },
            {
              title: 'C++ Systems & OOPs',
              desc: 'Pointers, memory management, STL containers, and competitive programming.',
              path: '/cpp/basics/intro',
              tag: 'C++',
            },
            {
              title: 'JavaScript Modern ES6+',
              desc: 'Asynchronous JS, promises, async/await, closures, and DOM manipulation.',
              path: '/javascript/basics/intro',
              tag: 'JavaScript',
            },
          ].map((course, idx) => (
            <div
              key={idx}
              className="glass-card p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-lg hover:border-purple-400 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300">
                  {course.tag}
                </span>
              </div>
              <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">{course.title}</h3>
              <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed mb-4 font-medium">
                {course.desc}
              </p>
              <NavLink
                to={course.path}
                className="text-xs font-bold text-purple-600 dark:text-purple-400 hover:underline inline-flex items-center gap-1"
              >
                Start Learning <FaChevronRight className="text-[10px]" />
              </NavLink>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
