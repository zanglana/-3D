import React, { useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useIsMobile from "../hooks/useIsMobile";

gsap.registerPlugin(ScrollTrigger);

function Model() {
  const group = useRef();
  const matMain = useRef();
  const matAccent = useRef();

  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y += 0.002;
      group.current.rotation.x = Math.sin(clock.elapsedTime * 0.2) * 0.08;
    }
  });

  useEffect(() => {
    const section = document.getElementById("product");
    if (!section) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top center",
        end: "bottom top",
        scrub: 0.6,
      },
    });

    // 放大
    tl.to(group.current.scale, { x: 1.8, y: 1.8, z: 1.8, ease: "power1.out" }, 0);
    // 材质颜色渐变 (主色向青蓝)
    tl.to(matMain.current.color, { r: 0.12, g: 0.6, b: 1 }, 0);
    tl.to(matAccent.current.color, { r: 0.9, g: 0.6, b: 0.2 }, 0);

    return () => {
      tl.scrollTrigger && tl.scrollTrigger.kill();
      tl.kill();
    };
  }, []);

  return (
    <group ref={group} scale={[1,1,1]}>
      {/* 大球体（分段、略微碎片化感） */}
      <mesh position={[0, 0, 0]} castShadow>
        <sphereGeometry args={[1.6, 64, 64]} />
        <meshStandardMaterial ref={matMain} color={new THREE.Color("#7DD3FC")} metalness={0.6} roughness={0.2} envMapIntensity={0.8} />
      </mesh>

      {/* 内部环面 */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <torusGeometry args={[2.2, 0.18, 32, 120]} />
        <meshStandardMaterial ref={matAccent} color={new THREE.Color("#F472B6")} metalness={0.9} roughness={0.1} />
      </mesh>

      {/* 结（knot） */}
      <mesh position={[0.8, -0.4, 0.6]} rotation={[0.8, 0.5, 0.2]}>
        <torusKnotGeometry args={[0.35, 0.08, 128, 32]} />
        <meshStandardMaterial color={"#A78BFA"} metalness={0.8} roughness={0.15} />
      </mesh>

      {/* 轻微发光的平面光斑 */}
      <mesh position={[0, -1.6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[6, 6]} />
        <meshBasicMaterial color={"#081126"} transparent opacity={0.65} />
      </mesh>
    </group>
  );
}

export default function Product3D() {
  const isMobile = useIsMobile();
  return (
    <div className="w-full h-screen relative">
      <Canvas camera={{ position: [0, 0, 7], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={0.6} />
        <spotLight position={[-10, 10, 5]} intensity={0.1} />
        <React.Suspense fallback={<Html center>加载中...</Html>}>
          <Model />
        </React.Suspense>
        <OrbitControls enablePan={false} enableZoom={!isMobile} enableRotate={!isMobile} />
      </Canvas>

      <div className="absolute z-10 bottom-8 left-1/2 transform -translate-x-1/2 text-center">
        <div className="glass px-6 py-3 rounded-full shadow-glow">
          <div className="text-sm text-gray-200">拖动以旋转模型（移动端已禁用）</div>
        </div>
      </div>
    </div>
  );
}
