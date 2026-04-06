"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, Grid, Float } from "@react-three/drei";
import type { Group } from "three";

/* Slow orbiting camera — looks down at the floor plan */
function CameraRig() {
  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.1;
    state.camera.position.set(Math.sin(t) * 3.5, 7.5, Math.cos(t) * 3.5);
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

/* The entire floor plan rotates very slowly on Y */
function FloorPlan() {
  const ref = useRef<Group>(null);
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.02;
  });

  const wall = "#1a1a1a";
  const fixture = "#999";
  const dim = "#c8d5b9";
  const dim2 = "#d4b5b0";

  return (
    <group ref={ref}>
      {/* ---- Outer walls ---- */}
      {/* Bottom wall — left segment */}
      <Line points={[[-4,0,-2.5], [-0.6,0,-2.5]]} color={wall} lineWidth={2.5} />
      {/* Bottom wall — right segment (door gap) */}
      <Line points={[[0.6,0,-2.5], [4,0,-2.5]]} color={wall} lineWidth={2.5} />
      {/* Right wall */}
      <Line points={[[4,0,-2.5], [4,0,2.5]]} color={wall} lineWidth={2.5} />
      {/* Top wall */}
      <Line points={[[4,0,2.5], [-4,0,2.5]]} color={wall} lineWidth={2.5} />
      {/* Left wall */}
      <Line points={[[-4,0,2.5], [-4,0,-2.5]]} color={wall} lineWidth={2.5} />

      {/* ---- Interior partitions ---- */}
      {/* Kitchen divider (vertical) */}
      <Line points={[[0,0,2.5], [0,0,-0.3]]} color={wall} lineWidth={2} />
      {/* Bathroom divider (vertical) */}
      <Line points={[[2.2,0,2.5], [2.2,0,0.6]]} color={wall} lineWidth={2} />
      {/* Hallway wall (horizontal) */}
      <Line points={[[0,0,0.3], [1.5,0,0.3]]} color={wall} lineWidth={2} />
      <Line points={[[1.9,0,0.3], [2.2,0,0.3]]} color={wall} lineWidth={2} />

      {/* ---- Kitchen fixtures ---- */}
      <Float speed={0.6} floatIntensity={0.15} rotationIntensity={0}>
        <group>
          {/* Counter L-shape */}
          <Line points={[[0.2,0.03,2.2], [0.2,0.03,0.8], [1.2,0.03,0.8]]} color={fixture} lineWidth={1.5} />
          {/* Sink circle (approximated) */}
          <Line
            points={[
              [0.6,0.03,1.8], [0.8,0.03,1.9], [1.0,0.03,1.8],
              [0.8,0.03,1.7], [0.6,0.03,1.8],
            ]}
            color={fixture}
            lineWidth={1}
          />
          {/* Stove */}
          <Line
            points={[[0.2,0.03,1.2], [0.6,0.03,1.2], [0.6,0.03,0.8], [0.2,0.03,0.8]]}
            color={fixture}
            lineWidth={1}
          />
        </group>
      </Float>

      {/* ---- Bathroom fixtures ---- */}
      <Float speed={0.5} floatIntensity={0.12} rotationIntensity={0}>
        <group>
          {/* Bathtub */}
          <Line
            points={[
              [2.5,0.03,2.2], [3.7,0.03,2.2], [3.7,0.03,1.2],
              [2.5,0.03,1.2], [2.5,0.03,2.2],
            ]}
            color={fixture}
            lineWidth={1.5}
          />
          {/* Inner tub line */}
          <Line
            points={[
              [2.65,0.03,2.05], [3.55,0.03,2.05], [3.55,0.03,1.35],
              [2.65,0.03,1.35], [2.65,0.03,2.05],
            ]}
            color={fixture}
            lineWidth={0.8}
          />
          {/* Toilet */}
          <Line
            points={[
              [2.5,0.03,0.9], [3.1,0.03,0.9], [3.1,0.03,0.5],
              [2.5,0.03,0.5], [2.5,0.03,0.9],
            ]}
            color={fixture}
            lineWidth={1}
          />
          {/* Vanity */}
          <Line
            points={[[3.8,0.03,0.9], [3.8,0.03,0.3]]}
            color={fixture}
            lineWidth={1.5}
          />
        </group>
      </Float>

      {/* ---- Living room furniture ---- */}
      <Float speed={0.4} floatIntensity={0.1} rotationIntensity={0}>
        <group>
          {/* Sofa */}
          <Line
            points={[
              [-3.6,0.03,-0.5], [-1.5,0.03,-0.5], [-1.5,0.03,-1.2],
              [-3.6,0.03,-1.2], [-3.6,0.03,-0.5],
            ]}
            color={fixture}
            lineWidth={1}
          />
          {/* Coffee table */}
          <Line
            points={[
              [-3.0,0.03,0], [-2.0,0.03,0], [-2.0,0.03,0.5],
              [-3.0,0.03,0.5], [-3.0,0.03,0],
            ]}
            color={fixture}
            lineWidth={0.8}
          />
        </group>
      </Float>

      {/* ---- Dimension lines ---- */}
      {/* Horizontal dim (bottom) */}
      <Line points={[[-4,0.01,-3.3], [4,0.01,-3.3]]} color={dim} lineWidth={1} />
      <Line points={[[-4,0.01,-3.1], [-4,0.01,-3.5]]} color={dim} lineWidth={1} />
      <Line points={[[4,0.01,-3.1], [4,0.01,-3.5]]} color={dim} lineWidth={1} />

      {/* Vertical dim (left) */}
      <Line points={[[-4.8,0.01,-2.5], [-4.8,0.01,2.5]]} color={dim2} lineWidth={1} />
      <Line points={[[-4.6,0.01,-2.5], [-5.0,0.01,-2.5]]} color={dim2} lineWidth={1} />
      <Line points={[[-4.6,0.01,2.5], [-5.0,0.01,2.5]]} color={dim2} lineWidth={1} />

      {/* Partition dim */}
      <Line points={[[0,0.01,3.2], [2.2,0.01,3.2]]} color={dim} lineWidth={0.8} />
      <Line points={[[0,0.01,3.0], [0,0.01,3.4]]} color={dim} lineWidth={0.8} />
      <Line points={[[2.2,0.01,3.0], [2.2,0.01,3.4]]} color={dim} lineWidth={0.8} />

      {/* ---- Door arc (quarter circle for main door) ---- */}
      <Line
        points={Array.from({ length: 9 }, (_, i) => {
          const angle = (Math.PI / 2) * (i / 8);
          return [0.6 + Math.cos(angle) * 1.2, 0.01, -2.5 + Math.sin(angle) * 1.2] as [number, number, number];
        })}
        color="#ccc"
        lineWidth={0.6}
      />
    </group>
  );
}

export function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 7.5, 3.5], fov: 40 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
      style={{ background: "transparent" }}
    >
      <CameraRig />
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 10, 5]} intensity={0.3} />

      <Grid
        cellSize={0.5}
        cellThickness={0.5}
        cellColor="#e8e8e5"
        sectionSize={2}
        sectionThickness={0.8}
        sectionColor="#ddddd8"
        fadeDistance={14}
        infiniteGrid
        position={[0, -0.02, 0]}
      />

      <FloorPlan />
    </Canvas>
  );
}
