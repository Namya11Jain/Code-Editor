import { Outlet, NavLink } from 'react-router-dom';
import { FaJs } from 'react-icons/fa';

function JavaScriptMain() {
  const navItems = [
    { to: 'basics/intro', label: 'Introduction' },
    { to: 'basics/variables', label: 'Variables' },
    { to: 'basics/datatypes', label: 'Data Types' },
    { to: 'basics/functions', label: 'Functions' },
    { to: 'oops/classes-and-objects', label: 'Classes & Objects' },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50 dark:bg-[#0f1117] text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300">
      
      {/* Modern Glassmorphic Sidebar */}
      <aside className="w-full md:w-64 glass-card bg-white/80 dark:bg-[#181a26]/80 border-b md:border-b-0 md:border-r border-gray-200/80 dark:border-gray-800/80 shadow-lg">
        <div className="p-5 border-b border-gray-100 dark:border-gray-800/60 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 text-gray-900 flex items-center justify-center text-xl shadow-md font-bold">
            <FaJs />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-gray-900 dark:text-white">JavaScript Tutorial</h2>
            <span className="text-[10px] uppercase font-bold text-purple-600 dark:text-purple-400 tracking-wider">Language Guide</span>
          </div>
        </div>

        <nav className="p-3 overflow-x-auto md:overflow-visible">
          <ul className="flex md:flex-col gap-1.5 text-xs font-bold whitespace-nowrap">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `block px-4 py-2.5 rounded-xl transition-all duration-200 ${
                      isActive
                        ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-extrabold shadow-md shadow-purple-500/20'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/30'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main Content View */}
      <main className="flex-1 p-6 md:p-8 bg-gray-50 dark:bg-[#0f1117] transition-colors duration-300">
        <Outlet />
      </main>
    </div>
  );
}

export default JavaScriptMain;
