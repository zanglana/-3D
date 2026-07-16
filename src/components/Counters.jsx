import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const items = [
  { label: "用户数", value: 120000 },
  { label: "项目数", value: 842 },
  { label: "好评率", value: 98.6, isPercent: true },
  { label: "合作伙伴", value: 64 },
];

export default function Counters() {
  const containerRef = useRef();

  useEffect(() => {
    const nodes = containerRef.current.querySelectorAll(".counter-number");
    nodes.forEach((node, idx) => {
      const end = parseFloat(node.dataset.value);
      const obj = { val: 0 };
      gsap.to(obj, {
        val: end,
        duration: 2.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center",
          toggleActions: "play none none reverse",
        },
        onUpdate: () => {
          const display = items[idx].isPercent ? obj.val.toFixed(1) + "%" : Math.floor(obj.val).toLocaleString();
          node.innerText = display;
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(s => s.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="max-w-5xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-bold text-center mb-10">实时指标</h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
        {items.map((it) => (
          <div key={it.label} className="glass p-6 rounded-lg">
            <div className="text-4xl font-extrabold counter-number" data-value={it.value}>{it.isPercent ? "0.0%" : "0"}</div>
            <div className="mt-2 text-gray-300">{it.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
