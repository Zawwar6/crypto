import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { motion } from "framer-motion";

const data = [
  { name: "Mon", price: 30000 },
  { name: "Tue", price: 32000 },
  { name: "Wed", price: 31500 },
  { name: "Thu", price: 35000 },
  { name: "Fri", price: 34000 },
  { name: "Sat", price: 36000 },
  { name: "Sun", price: 37000 },
];

const Stats = () => {
  return (
    <section className="bg-[#051a2b] text-white py-20 px-4 md:px-8 w-full min-h-screen">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-blue-400">
          Weekly Bitcoin Trend
        </h2>
        <p className="text-gray-400 text-lg">
          Track the price of Bitcoin in the last 7 days
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="w-full bg-[#0f172a] px-4 md:px-10 py-8 rounded-xl shadow-lg"
      >
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={data}>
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
              dataKey="price"
              stroke="#38bdf8"
              strokeWidth={3}
              dot={{ r: 5 }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>
    </section>
  );
};

export default Stats;
