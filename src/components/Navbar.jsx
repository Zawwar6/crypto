import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";

const navItems = ["Home", "Market", "About", "News"];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full bg-[#0a0a0a] text-white shadow-md py-4 px-6 fixed top-0 z-50"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <motion.h1
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-2xl font-bold text-blue-400 cursor-pointer"
        >
          CryptoX
        </motion.h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-sm font-medium text-gray-300">
          {navItems.map((item) => (
            <motion.li
              key={item}
              whileHover={{ scale: 1.1, color: "#38bdf8" }}
              transition={{ type: "spring", stiffness: 300 }}
              className="cursor-pointer hover:text-blue-400 transition"
            >
              {item}
            </motion.li>
          ))}
        </ul>

        {/* Desktop Contact Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="hidden md:block bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-full transition text-sm shadow-lg"
        >
          Contact
        </motion.button>

        {/* Hamburger Icon */}
        <div className="md:hidden">
          {menuOpen ? (
            <FiX
              className="text-white text-2xl cursor-pointer"
              onClick={() => setMenuOpen(false)}
            />
          ) : (
            <FiMenu
              className="text-white text-2xl cursor-pointer"
              onClick={() => setMenuOpen(true)}
            />
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#0f172a] flex flex-col items-center gap-6 py-6 mt-4 rounded-lg text-sm font-medium text-gray-300"
          >
            {navItems.map((item) => (
              <li
                key={item}
                className="cursor-pointer hover:text-blue-400 transition"
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </li>
            ))}
            <button
              className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-full transition text-sm shadow-lg"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
