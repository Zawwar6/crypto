import React from "react";
import { motion } from "framer-motion";

const news = [
  {
    image: "/btc.jpg",
    title: "Bitcoin Surges Above $65K",
    summary: "Bitcoin breaks past resistance and rallies to $65,000 as investor confidence grows.",
  },
  {
    image: "/eth.jpg",
    title: "Ethereum Gas Fees Drop",
    summary: "Network upgrade brings down Ethereum gas fees significantly for DeFi users.",
  },
  {
    image: "xrp.jpeg",
    title: "US Hints Crypto Regulation",
    summary: "US Treasury hints at tighter regulations to safeguard investors in crypto space.",
  },
];

const News = () => {
  return (
    <section className="bg-[#0a0a0a] text-white py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-blue-400 mb-4">
          Latest Crypto News
        </h2>
        <p className="text-gray-400 text-lg">
          Stay updated with the latest news from the crypto world.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {news.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            viewport={{ once: true }}
            className="backdrop-blur-md bg-white/5 border border-white/10 rounded-xl overflow-hidden shadow-md hover:shadow-blue-500/20 transition duration-300 ease-in-out"
          >
            <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-blue-300 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-300 text-sm">{item.summary}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default News;
