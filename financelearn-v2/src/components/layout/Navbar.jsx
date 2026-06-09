import { useState, useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { ThemeContext } from "../../context/ThemeContext";
import { motion } from "framer-motion";

const Navbar = () => {
  const { dark, setDark } = useContext(ThemeContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { to: "/", label: "Home" },
    { to: "/courses", label: "Courses" },
    { to: "/quiz", label: "Quiz" },
    { to: "/policies", label: "Policies" },
  ];

  return (
    <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        <Link to="/" className="text-xl font-bold text-green-600">
          FinanceLearn
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                isActive
                  ? "text-green-600 font-semibold"
                  : "text-gray-600 dark:text-gray-300 hover:text-green-600 transition-colors"
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* Theme toggle */}
          <button
            onClick={() => setDark(!dark)}
            className={`w-14 h-7 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${dark ? "bg-gray-700" : "bg-yellow-400"}`}
          >
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className={`w-5 h-5 bg-white rounded-full shadow flex items-center justify-center text-xs ${dark ? "ml-auto" : ""}`}
            >
              {dark ? "🌙" : "☀️"}
            </motion.div>
          </button>

          <Link
            to="/login"
            className="hidden md:block text-sm text-gray-600 dark:text-gray-300 hover:text-green-600 transition-colors"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-1.5 rounded-lg text-sm transition-colors"
          >
            Sign Up
          </Link>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-gray-600 dark:text-gray-300 text-xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-700 px-4 py-3 space-y-3">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setMenuOpen(false)}
              className="block text-sm text-gray-700 dark:text-gray-200 hover:text-green-600"
            >
              {label}
            </NavLink>
          ))}
          <Link to="/login" onClick={() => setMenuOpen(false)} className="block text-sm text-gray-700 dark:text-gray-200">Login</Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
