"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";

import { SceneShell } from "@/components/three/scene-shell";

/**
 * Luma hero visual — procedural, layered tooth (enamel shell / dentin core /
 * roots) with champagne orbit rings. No external model files: everything is
 * generated from geometry so it can never 404. To use a licensed GLB later,
 * replace <ToothModel /> with a drei `useGLTF` model and keep the same props.
 */
export const TOOTH_CONFIG = {
  lighting: { key: "#fff1d6", fill: "#cfe3d6", rim: "#e9c98f", dpr: [1, 1.75] as [number, number] },
  materials: {
    enamel: { color: "#f8f4ea", attenuation: "#e6d3ab" },
    dentin: { color: "#d8bd8c", emissive: "#6e4f22" },
    gold: "#c6a675",
  },
  /** How far the enamel lifts away from the core at full scroll (layer separation). */
  separation: 0.85,
};

function buildCrown(seg: number) {
  const g = new THREE.SphereGeometry(1, seg, seg);
  const pos = g.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    let { x, y, z } = v;
    x *= 1.08;
    z *= 0.96;
    y *= 0.8;
    const top = THREE.MathUtils.smoothstep(y, 0, 0.8);
    const r2 = x * x + z * z;
    y += top * 0.12 * Math.cos(x * 6.5) * Math.cos(z * 6.5);
    y -= top * 0.2 * Math.exp(-r2 * 9);
    if (y < 0) {
      const k = 1 + y * 0.28;
      x *= k;
      z *= k;
    }
    pos.setXYZ(i, x, y, z);
  }
  g.computeVertexNormals();
  return g;
}

function buildRoot(seg: number, bend: number) {
  const g = new THREE.CylinderGeometry(0.27, 0.05, 1.5, Math.max(24, seg / 2), 12, true);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const t = (0.75 - y) / 1.5; // 0 top → 1 tip
    pos.setX(i, pos.getX(i) + bend * t * t);
  }
  g.computeVertexNormals();
  return g;
}

function ToothModel({
  pointer,
  reduced,
}: {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  reduced: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const enamel = useRef<THREE.Group>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const m = TOOTH_CONFIG.materials;

  const seg = typeof window !== "undefined" && window.innerWidth < 768 ? 56 : 112;
  const crown = useMemo(() => buildCrown(seg), [seg]);
  const rootL = useMemo(() => buildRoot(seg, -0.18), [seg]);
  const rootR = useMemo(() => buildRoot(seg, 0.18), [seg]);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const t = reduced ? 0 : state.clock.elapsedTime;
    const px = reduced ? 0 : pointer.current.x;
    const py = reduced ? 0 : pointer.current.y;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, 0.5 + Math.sin(t * 0.25) * 0.35 + px * 0.35, 3, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.08 + py * 0.12, 3, dt);
    g.position.y = Math.sin(t * 0.8) * 0.06;
    const s = reduced ? 0 : Math.min(1, window.scrollY / (window.innerHeight * 0.9));
    if (enamel.current) {
      enamel.current.position.y = THREE.MathUtils.damp(enamel.current.position.y, s * TOOTH_CONFIG.separation, 4, dt);
    }
    if (ringA.current) ringA.current.rotation.z = t * 0.12;
    if (ringB.current) ringB.current.rotation.z = -t * 0.08;
  });

  return (
    <group ref={group} scale={0.92} position={[0, 0.3, 0]}>
      {/* roots (fixed) */}
      <mesh geometry={rootL} position={[-0.4, -1.12, 0]} rotation={[0, 0, 0.05]}>
        <meshPhysicalMaterial color="#eee4cf" roughness={0.42} clearcoat={0.5} side={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={rootR} position={[0.4, -1.12, 0]} rotation={[0, 0, -0.05]}>
        <meshPhysicalMaterial color="#eee4cf" roughness={0.42} clearcoat={0.5} side={THREE.DoubleSide} />
      </mesh>

      {/* dentin core */}
      <mesh geometry={crown} scale={[0.8, 0.8, 0.8]} position={[0, -0.04, 0]}>
        <meshPhysicalMaterial
          color={m.dentin.color}
          emissive={m.dentin.emissive}
          emissiveIntensity={0.25}
          roughness={0.5}
          metalness={0.15}
        />
      </mesh>

      {/* enamel shell — lifts with scroll */}
      <group ref={enamel}>
        <mesh geometry={crown}>
          <meshPhysicalMaterial
            color={m.enamel.color}
            roughness={0.16}
            clearcoat={1}
            clearcoatRoughness={0.08}
            transmission={0.42}
            thickness={0.9}
            ior={1.45}
            attenuationColor={m.enamel.attenuation}
            attenuationDistance={1.4}
            envMapIntensity={1.2}
          />
        </mesh>
      </group>

      {/* champagne orbit rings */}
      <mesh ref={ringA} rotation={[Math.PI / 2.3, 0.2, 0]}>
        <torusGeometry args={[1.6, 0.016, 16, 220]} />
        <meshStandardMaterial color={m.gold} metalness={1} roughness={0.25} />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 2.9, -0.35, 0.6]}>
        <torusGeometry args={[1.95, 0.009, 12, 220]} />
        <meshStandardMaterial color={m.gold} metalness={1} roughness={0.3} transparent opacity={0.6} />
      </mesh>

      <Sparkles count={26} scale={[3.6, 4.2, 2.5]} size={2.2} speed={0.25} color="#f3dcae" opacity={0.7} />
    </group>
  );
}

export default function ToothHero({ fallback }: { fallback: React.ReactNode }) {
  return (
    <SceneShell
      label="Interactive 3D model of a tooth showing its enamel, dentin and root layers"
      settings={TOOTH_CONFIG.lighting}
      fallback={fallback}
      camera={{ position: [0, 0.2, 8.4], fov: 32 }}
      className="size-full"
    >
      {({ pointer, reduced }) => <ToothModel pointer={pointer} reduced={reduced} />}
    </SceneShell>
  );
}
