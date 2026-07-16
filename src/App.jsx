import React, { Suspense, useRef, useEffect } from "react";
import Hero from "./components/Hero";
import Product3D from "./components/Product3D";
import Features from "./components/Features";
import Counters from "./components/Counters";
import Footer from "./components/Footer";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const mainRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.refresh();
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="min-h-screen bg-[#0b0f14] text-white font-inter">
      <main className="w-full">
        <section id="hero" className="min-h-screen flex items-center justify-center relative">
          <Hero />
        </section>

        <section id="product" className="min-h-screen flex items-center justify-center relative">
          <Suspense fallback={<div className="text-center py-20">加载 3D 模型...</div>}>
            <Product3D />
          </Suspense>
        </section>

        <section id="features" className="min-h-screen flex items-center justify-center">
          <Features />
        </section>

        <section id="counters" className="min-h-screen flex items-center justify-center">
          <Counters />
        </section>

        <footer className="w-full">
          <Footer />
        </footer>
      </main>
    </div>
  );
}
