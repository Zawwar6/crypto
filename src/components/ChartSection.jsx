import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { motion } from "framer-motion";

const btcData = [
  { name: "Mon", value: 30000 },
  { name: "Tue", value: 32000 },
  { name: "Wed", value: 31500 },
  { name: "Thu", value: 35000 },
  { name: "Fri", value: 34000 },
  { name: "Sat", value: 36000 },
  { name: "Sun", value: 37000 },
];

const ethData = [
  { name: "Mon", value: 2100 },
  { name: "Tue", value: 2200 },
  { name: "Wed", value: 2250 },
  { name: "Thu", value: 2300 },
  { name: "Fri", value: 2150 },
  { name: "Sat", value: 2400 },
  { name: "Sun", value: 2500 },
];

const ChartSection = () => {
  return (
    <section className="bg-[#0a0a0a] text-white py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-blue-400 mb-4">
          Market Charts
        </h2>
        <p className="text-gray-400 text-lg">
          Analyze weekly price movements of popular cryptocurrencies
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-7xl mx-auto">
        {/* Bitcoin Chart */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-6 shadow-lg"
        >
          <h3 className="text-xl font-semibold text-blue-300 mb-4">Bitcoin (BTC)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={btcData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{ backgroundColor: "#1e293b", border: "none" }}
                labelStyle={{ color: "#38bdf8" }}
                itemStyle={{ color: "#ffffff" }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#facc15"
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Ethereum Chart */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-6 shadow-lg"
        >
          <h3 className="text-xl font-semibold text-purple-300 mb-4">Ethereum (ETH)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={ethData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{ backgroundColor: "#1e293b", border: "none" }}
                labelStyle={{ color: "#c084fc" }}
                itemStyle={{ color: "#ffffff" }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#c084fc"
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </section>
  );
};

export default ChartSection;
