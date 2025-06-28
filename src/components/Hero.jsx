import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative text-white min-h-screen flex items-center justify-center px-6 md:px-12 pt-32 overflow-hidden">
      
      {/* Gradient Background Blur Layers */}
      <div className="absolute inset-0 -z-10 bg-[#0a0a0a]">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-800 rounded-full mix-blend-multiply blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-900 rounded-full mix-blend-multiply blur-3xl opacity-30 animate-pulse" />
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-cyan-400 rounded-full mix-blend-multiply blur-2xl opacity-20 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
      </div>

      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Left Content */}
        <motion.div
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.9 }}
          className="space-y-8 z-10"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Track <span className="text-blue-500">Crypto</span><br />
            Live & Smartly
          </h1>
          <p className="text-gray-300 text-lg md:text-xl">
            Stay updated with real-time prices, charts, and market insights. Your all-in-one crypto tracking solution.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-600 hover:bg-blue-500 px-8 py-3 rounded-full text-white font-semibold text-lg shadow-lg"
          >
            Get Started
          </motion.button>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.9 }}
          className="flex justify-center z-10"
        >
          <img
            src="/cr.png"
            alt="Crypto Graph"
            className="w-full max-w-[500px] md:max-w-[600px] object-contain"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
