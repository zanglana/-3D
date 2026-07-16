import React from "react";
import { Canvas } from "@react-three/fiber";
import Particles from "./Particles";
import Typewriter from "./Typewriter";
import { motion } from "framer-motion";
import useIsMobile from "../hooks/useIsMobile";

export default function Hero() {
  const isMobile = useIsMobile();

  return (
    <div className="w-full h-screen relative overflow-hidden flex items-center justify-center">
      <Canvas className="absolute inset-0" camera={{ position: [0, 0, 10], fov: 50 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 5, 5]} intensity={0.4} />
        <React.Suspense fallback={null}>
          <Particles count={isMobile ? 500 : 1500} />
        </React.Suspense>
      </Canvas>

      <div className="relative z-10 text-center px-6">
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl font-extrabold tracking-tight"
        >
          未来已来
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-6 text-lg md:text-2xl text-gray-300"
        >
          <Typewriter text="沉浸式品牌展示，从此刻开始。" speed={60} />
        </motion.div>

        <div className="mt-10 flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2 }}
            className="scroll-indicator"
          >
            <motion.div
              className="scroll-dot"
              animate={{ y: [0, 18, 0], opacity: [1, 0.6, 1] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
