import React from "react";
import { motion } from "framer-motion";
import { FaChartLine, FaShieldAlt, FaRocket } from "react-icons/fa";

const features = [
  {
    icon: <FaChartLine className="text-blue-400 text-3xl" />,
    title: "Live Market Data",
    desc: "Get real-time updates and accurate price charts for all major cryptocurrencies.",
  },
  {
    icon: <FaShieldAlt className="text-purple-400 text-3xl" />,
    title: "Secure & Reliable",
    desc: "Built with modern security standards and trusted data APIs.",
  },
  {
    icon: <FaRocket className="text-cyan-400 text-3xl" />,
    title: "Fast & Intuitive",
    desc: "Blazing fast performance with a smooth user experience on all devices.",
  },
];

const About = () => {
  return (
    <section className="bg-[#051a2b] text-white py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-blue-400">
            About CryptoX
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            CryptoX is your trusted platform for live crypto insights. We aim to make crypto tracking accessible, accurate, and user-friendly. From Bitcoin to altcoins, track everything in one place.
          </p>
          <div className="space-y-6">
            {features.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div>{feature.icon}</div>
                <div>
                  <h4 className="text-xl font-semibold">{feature.title}</h4>
                  <p className="text-gray-400">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Side Graphic or Image */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <img
            src="/image.jpg" // Replace with your image path
            alt="About CryptoX"
            className="w-full max-w-[700px] rounded-2xl shadow-lg object-contain"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default About;
