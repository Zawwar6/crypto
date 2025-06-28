import React from "react";
import { motion } from "framer-motion";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#0a0a0a] text-white px-6 md:px-12 py-16 border-t border-white/10 relative overflow-hidden">
      {/* Animated Background Blurs */}
      <div className="absolute top-[-100px] left-[-100px] w-[250px] h-[250px] bg-blue-500/20 blur-[160px] rounded-full z-0" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[250px] h-[250px] bg-cyan-500/20 blur-[160px] rounded-full z-0" />

      <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-3 gap-10 items-start text-sm">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-blue-400 mb-2">CryptoX</h2>
          <p className="text-gray-400">
            Your smart companion in the crypto world. Track trends, stay ahead, and invest wisely.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col gap-2">
          <h3 className="text-white font-semibold mb-2">Quick Links</h3>
          <a href="#home" className="text-gray-400 hover:text-blue-400 transition">Home</a>
          <a href="#market" className="text-gray-400 hover:text-blue-400 transition">Market</a>
          <a href="#about" className="text-gray-400 hover:text-blue-400 transition">About</a>
          <a href="#contact" className="text-gray-400 hover:text-blue-400 transition">Contact</a>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-white font-semibold mb-3">Follow Us</h3>
          <div className="flex gap-4 text-xl">
            <a href="#" className="hover:text-blue-500 transition"><FaFacebookF /></a>
            <a href="#" className="hover:text-cyan-500 transition"><FaTwitter /></a>
            <a href="#" className="hover:text-pink-400 transition"><FaInstagram /></a>
            <a href="#" className="hover:text-blue-300 transition"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="relative z-10 border-t border-white/10 mt-12 pt-6 text-center text-gray-500 text-xs">
        © {new Date().getFullYear()} CryptoX. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
