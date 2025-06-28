import React from "react";
import { motion } from "framer-motion";
import { FaArrowTrendUp, FaArrowTrendDown } from "react-icons/fa6";

const coins = [
  {
    name: "Bitcoin",
    symbol: "BTC",
    price: "$65,432",
    change: "+2.5%",
    icon: "/btc.jpg",
  },
  {
    name: "Ethereum",
    symbol: "ETH",
    price: "$3,150",
    change: "+1.8%",
    icon: "/eth.jpg",
  },
  {
    name: "Solana",
    symbol: "SOL",
    price: "$147.80",
    change: "-0.6%",
    icon: "/sol.jpg",
  },
  {
    name: "Ripple",
    symbol: "XRP",
    price: "$0.58",
    change: "-1.2%",
    icon: "/xrp.jpeg",
  },
];

const TopCoins = () => {
  return (
    <section className="bg-[#0f172a] text-white py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-blue-400">
          Top Cryptos
        </h2>
        <p className="text-gray-400 text-lg">
          Explore trending cryptocurrencies and market movers.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
        {coins.map((coin, index) => (
          <motion.div
            key={coin.symbol}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15, duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, rotateX: 5, rotateY: -5 }}
            className="group relative bg-white/5 backdrop-blur-lg border border-blue-500/20 rounded-2xl p-6 transition duration-500 ease-in-out shadow-[0_0_20px_rgba(0,255,255,0.05)] hover:shadow-blue-500/30"
          >
            {/* Glow Ring */}
            <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-blue-600/20 to-cyan-500/10 blur-lg opacity-0 group-hover:opacity-100 transition duration-500" />

            {/* Coin Image */}
            <div className="relative z-10 flex flex-col items-center mb-4">
              <div className="w-20 h-20 rounded-full bg-white/10 p-2 border border-blue-500/30 shadow-inner">
                <img
                  src={coin.icon}
                  alt={coin.name}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            {/* Coin Info */}
            <div className="relative z-10 text-center space-y-2">
              <h3 className="text-xl font-bold">{coin.name}</h3>
              <p className="text-sm text-gray-400">{coin.symbol}</p>
              <div className="text-2xl font-semibold">{coin.price}</div>
              <div
                className={`flex justify-center items-center gap-2 text-lg ${
                  coin.change.startsWith("-")
                    ? "text-red-500"
                    : "text-green-400"
                }`}
              >
                {coin.change.startsWith("-") ? (
                  <FaArrowTrendDown />
                ) : (
                  <FaArrowTrendUp />
                )}
                <span>{coin.change}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TopCoins;
