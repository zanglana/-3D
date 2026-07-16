import React from "react";
import { motion } from "framer-motion";

const socials = [
  { name: "Twitter", icon: "🐦", href: "#" },
  { name: "Dribbble", icon: "🏀", href: "#" },
  { name: "Github", icon: "🐙", href: "#" },
];

export default function Footer() {
  return (
    <div className="w-full py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="glass rounded-2xl p-6 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <div className="text-lg font-semibold">沉浸式 3D 品牌展示</div>
            <div className="text-gray-300 text-sm">© {new Date().getFullYear()} 未来已来</div>
          </div>

          <div className="flex gap-3">
            {socials.map((s) => (
              <motion.a
                key={s.name}
                href={s.href}
                className="w-12 h-12 rounded-full flex items-center justify-center bg-black bg-opacity-10"
                whileHover={{ rotate: 12, scale: 1.08 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <span style={{ fontSize: 18 }}>{s.icon}</span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
