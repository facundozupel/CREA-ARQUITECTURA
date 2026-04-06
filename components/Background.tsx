"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const COUNT = 220;

const PALETTE = [
  [0.78, 0.84, 0.73], // pastel green
  [0.83, 0.71, 0.69], // pastel rose
  [0.72, 0.77, 0.84], // pastel blue
  [0.85, 0.79, 0.64], // pastel gold
];

function Particles() {
  const ref = useRef<THREE.Points>(null);

  const { positions, velocities, sizes } = useMemo(() => {
    const pos = new Float32Array(COUNT * 3);
    const vel = new Float32Array(COUNT * 3);
    const siz = new Float32Array(COUNT);

    for (let i = 0; i < COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 28;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 28;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4;

      const speed = 0.001 + Math.random() * 0.004;
      const angle = Math.random() * Math.PI * 2;
      vel[i * 3] = Math.cos(angle) * speed;
      vel[i * 3 + 1] = Math.sin(angle) * speed;
      vel[i * 3 + 2] = 0;

      siz[i] = 0.04 + Math.random() * 0.08;
    }

    return { positions: pos, velocities: vel, sizes: siz };
  }, []);

  const colors = useMemo(() => {
    const col = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      const c = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      col[i * 3] = c[0];
      col[i * 3 + 1] = c[1];
      col[i * 3 + 2] = c[2];
    }
    return col;
  }, []);

  useFrame(() => {
    if (!ref.current) return;
    const pos = ref.current.geometry.attributes.position
      .array as Float32Array;

    for (let i = 0; i < COUNT; i++) {
      pos[i * 3] += velocities[i * 3];
      pos[i * 3 + 1] += velocities[i * 3 + 1];

      if (pos[i * 3] > 14) pos[i * 3] = -14;
      if (pos[i * 3] < -14) pos[i * 3] = 14;
      if (pos[i * 3 + 1] > 14) pos[i * 3 + 1] = -14;
      if (pos[i * 3 + 1] < -14) pos[i * 3 + 1] = 14;
    }

    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.07}
        vertexColors
        transparent
        opacity={0.45}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/* Slow-drifting thin lines — like faint architectural sketch marks */
function DriftingLines() {
  const groupRef = useRef<THREE.Group>(null);

  const lines = useMemo(() => {
    const arr: {
      start: [number, number, number];
      end: [number, number, number];
      color: string;
      speed: number;
      offset: number;
    }[] = [];

    const colors = ["#c8d5b9", "#d4b5b0", "#b8c5d6", "#d9c9a3"];

    for (let i = 0; i < 12; i++) {
      const horizontal = Math.random() > 0.5;
      const pos = (Math.random() - 0.5) * 20;
      const len = 3 + Math.random() * 8;
      const start = (Math.random() - 0.5) * 16;

      arr.push({
        start: horizontal ? [start, pos, -1] : [pos, start, -1],
        end: horizontal
          ? [start + len, pos, -1]
          : [pos, start + len, -1],
        color: colors[i % colors.length],
        speed: 0.0005 + Math.random() * 0.001,
        offset: Math.random() * Math.PI * 2,
      });
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.children.forEach((child, i) => {
      const line = lines[i];
      if (!line) return;
      const drift = Math.sin(t * 0.3 + line.offset) * 0.4;
      child.position.y = drift;
      child.position.x = Math.cos(t * 0.15 + line.offset) * 0.3;
    });
  });

  return (
    <group ref={groupRef}>
      {lines.map((l, i) => (
        <line key={i}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[new Float32Array([...l.start, ...l.end]), 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color={l.color}
            transparent
            opacity={0.12}
          />
        </line>
      ))}
    </group>
  );
}

export function Background() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div className="bg-particles" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 55 }}
        dpr={[1, 1]}
        gl={{ alpha: true, antialias: false }}
        style={{ background: "transparent" }}
      >
        <Particles />
        <DriftingLines />
      </Canvas>
    </div>
  );
}
