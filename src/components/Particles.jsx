import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

export default function Particles({ count = 1000 }) {
  const pointsRef = useRef();

  const { positions, colors, sizes } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    const colorA = new THREE.Color("#6EE7B7"); // green
    const colorB = new THREE.Color("#3B82F6"); // blue

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      // 随机分布在球壳/半径范围内
      const r = 6 + Math.random() * 8;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;
      positions[i3 + 0] = Math.cos(theta) * Math.cos(phi) * r;
      positions[i3 + 1] = Math.sin(phi) * r * 0.6;
      positions[i3 + 2] = Math.sin(theta) * Math.cos(phi) * r;

      // 基于高度混合颜色
      const t = (positions[i3 + 1] + 8) / 16; // 0..1
      const mixed = colorA.clone().lerp(colorB, t);
      colors[i3 + 0] = mixed.r;
      colors[i3 + 1] = mixed.g;
      colors[i3 + 2] = mixed.b;

      sizes[i] = 2 + Math.random() * 3;
    }

    return { positions, colors, sizes };
  }, [count]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.02;
      pointsRef.current.rotation.x = Math.sin(t * 0.1) * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={colors.length / 3} array={colors} itemSize={3} />
      </bufferGeometry>

      <pointsMaterial
        vertexColors
        size={0.08}
        sizeAttenuation
        depthWrite={false}
        transparent
        opacity={0.9}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
