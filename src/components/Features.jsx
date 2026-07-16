import React from "react";
import { motion } from "framer-motion";

const cards = [
  { title: "极速", desc: "闪电级加载，瞬间呈现品牌精华", icon: "⚡" },
  { title: "安全", desc: "企业级安全加密与访问控制", icon: "🔒" },
  { title: "智能", desc: "AI 驱动的个性化交互与分析", icon: "🤖" },
];

export default function Features() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <h2 className="text-4xl font-bold mb-8 text-center">产品特性</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ x: -80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: i * 0.18, type: "spring", stiffness: 80 }}
            className="glass p-6 rounded-xl cursor-pointer transform hover:-translate-y-2 transition"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-4"
            >
              <div className="w-14 h-14 rounded-lg flex items-center justify-center text-2xl bg-gradient-to-br from-indigo-500 to-pink-500 shadow-md">
                {c.icon}
              </div>
              <div>
                <h3 className="text-xl font-semibold">{c.title}</h3>
                <p className="text-gray-300 mt-1">{c.desc}</p>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
