"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { SceneShell } from "@/components/three/scene-shell";

/**
 * Motion Health hero visual — procedural, layered knee joint (femur, tibia,
 * fibula, patella, menisci, ACL/PCL) inside a translucent muscle envelope,
 * slowly flexing. Generated from geometry, so no model download can fail.
 * Swap <KneeModel /> for a licensed GLB (drei `useGLTF`) later; keep the
 * `flex` group name as the articulation point.
 */
export const KNEE_CONFIG = {
  lighting: { key: "#dff6fb", fill: "#7fb7c4", rim: "#b8dce0", dpr: [1, 1.75] as [number, number] },
  materials: { bone: "#e9e1cf", cartilage: "#8fc3ca", muscle: "#3f7c80", glow: "#9fe4ee" },
  /** Peak flexion in radians. */
  maxFlexion: 0.62,
};

/** Revolve a radius-by-height function into a smooth organic solid. */
function lathe(fn: (y: number) => number, y0: number, y1: number, steps: number, seg: number) {
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i <= steps; i++) {
    const y = y0 + ((y1 - y0) * i) / steps;
    pts.push(new THREE.Vector2(Math.max(0.001, fn(y)), y));
  }
  return new THREE.LatheGeometry(pts, seg);
}

function Tube({ points, radius, color }: { points: [number, number, number][]; radius: number; color: string }) {
  const geo = useMemo(
    () => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), 24, radius, 10, false),
    [points, radius]
  );
  return (
    <mesh geometry={geo}>
      <meshPhysicalMaterial color={color} roughness={0.35} clearcoat={0.6} />
    </mesh>
  );
}

function KneeModel({
  pointer,
  reduced,
}: {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  reduced: boolean;
}) {
  const root = useRef<THREE.Group>(null);
  const tibia = useRef<THREE.Group>(null);
  const patella = useRef<THREE.Group>(null);
  const hot = useRef<THREE.Mesh>(null);
  const halo = useRef<THREE.Mesh>(null);
  const m = KNEE_CONFIG.materials;
  const seg = typeof window !== "undefined" && window.innerWidth < 768 ? 28 : 56;

  const femur = useMemo(
    () => lathe((y) => 0.25 + 0.03 * Math.sin(y * 1.4) + 0.34 * Math.exp(-y * 2.3) * (y > 0 ? 1 : 0), 0.05, 3.1, 40, seg),
    [seg]
  );
  const tibiaGeo = useMemo(
    () => lathe((d) => 0.17 + 0.42 * Math.exp(-d * 3.4) + 0.09 * THREE.MathUtils.smoothstep(d, 2.3, 2.9), 0.05, 2.95, 40, seg),
    [seg]
  );
  const thigh = useMemo(
    () => lathe((y) => 0.42 + 0.34 * Math.sin((Math.PI * Math.min(y, 3.2)) / 3.3) * (1 - y * 0.06), 0, 3.2, 36, seg),
    [seg]
  );
  const calf = useMemo(
    () => lathe((d) => 0.3 + 0.2 * Math.exp(-((d - 0.95) ** 2) / 0.4) + 0.12 * (1 - d / 3), 0, 3, 36, seg),
    [seg]
  );

  const bone = (
    <meshPhysicalMaterial color={m.bone} roughness={0.48} clearcoat={0.35} clearcoatRoughness={0.4} sheen={0.4} />
  );

  useFrame((state, dt) => {
    const t = reduced ? 0 : state.clock.elapsedTime;
    const flex = reduced ? 0.25 : (Math.sin(t * 0.7) * 0.5 + 0.5) * KNEE_CONFIG.maxFlexion;
    if (tibia.current) tibia.current.rotation.x = flex;
    if (patella.current) patella.current.rotation.x = flex * 0.55;
    const r = root.current;
    if (r) {
      const px = reduced ? 0 : pointer.current.x;
      const py = reduced ? 0 : pointer.current.y;
      r.rotation.y = THREE.MathUtils.damp(r.rotation.y, -0.85 + px * 0.35 + Math.sin(t * 0.2) * 0.1, 3, dt);
      r.rotation.x = THREE.MathUtils.damp(r.rotation.x, py * 0.1, 3, dt);
    }
    if (hot.current && halo.current) {
      const p = reduced ? 0.5 : (Math.sin(t * 2.2) + 1) / 2;
      halo.current.scale.setScalar(1 + p * 1.4);
      (halo.current.material as THREE.MeshBasicMaterial).opacity = 0.5 - p * 0.4;
    }
  });

  return (
    <group ref={root} scale={0.92} position={[0, 0.1, 0]} rotation={[0, 0, 0.1]}>
      {/* thigh: femur + muscle envelope */}
      <group>
        <mesh geometry={femur} position={[0, 0.1, 0]}>
          {bone}
        </mesh>
        <mesh position={[-0.27, 0.2, 0]} scale={[0.46, 0.52, 0.56]}>
          <sphereGeometry args={[1, seg, seg]} />
          {bone}
        </mesh>
        <mesh position={[0.27, 0.2, 0]} scale={[0.46, 0.52, 0.56]}>
          <sphereGeometry args={[1, seg, seg]} />
          {bone}
        </mesh>
        <mesh geometry={thigh} position={[0, 0.05, 0]}>
          <meshPhysicalMaterial color={m.muscle} transparent opacity={0.09} roughness={0.12} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
        <mesh geometry={thigh} position={[0, 0.05, 0]} scale={1.012}>
          <meshBasicMaterial color="#b8dce0" wireframe transparent opacity={0.035} />
        </mesh>
      </group>

      {/* patella */}
      <group ref={patella}>
        <mesh position={[0, 0.0, 0.62]} scale={[0.27, 0.32, 0.14]}>
          <sphereGeometry args={[1, seg, seg]} />
          {bone}
        </mesh>
      </group>

      {/* shank articulates about the joint line */}
      <group ref={tibia}>
        <mesh geometry={tibiaGeo} position={[0, -0.28, 0]} scale={[1.05, 1, 0.9]}>
          {bone}
        </mesh>
        <mesh position={[0.52, -1.7, -0.08]}>
          <cylinderGeometry args={[0.06, 0.08, 2.3, 20]} />
          {bone}
        </mesh>
        {/* menisci */}
        <mesh position={[-0.27, -0.2, 0]} rotation={[Math.PI / 2, 0, 0.6]}>
          <torusGeometry args={[0.2, 0.055, 16, 36, Math.PI * 1.55]} />
          <meshPhysicalMaterial color={m.cartilage} roughness={0.25} clearcoat={0.8} transparent opacity={0.9} />
        </mesh>
        <mesh position={[0.27, -0.2, 0]} rotation={[Math.PI / 2, 0, 2.5]}>
          <torusGeometry args={[0.2, 0.055, 16, 36, Math.PI * 1.55]} />
          <meshPhysicalMaterial color={m.cartilage} roughness={0.25} clearcoat={0.8} transparent opacity={0.9} />
        </mesh>
        {/* cruciate ligaments */}
        <Tube points={[[0.1, 0.1, -0.1], [0.03, -0.1, 0.0], [-0.08, -0.26, 0.12]]} radius={0.032} color="#d7b27e" />
        <Tube points={[[-0.1, 0.1, 0.1], [-0.02, -0.1, 0.0], [0.08, -0.26, -0.12]]} radius={0.032} color="#cba374" />
        {/* calf envelope */}
        <mesh geometry={calf} position={[0, -0.25, -0.04]} scale={[1, -1, 1]}>
          <meshPhysicalMaterial color={m.muscle} transparent opacity={0.08} roughness={0.12} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
        <mesh geometry={calf} position={[0, -0.25, -0.04]} scale={[1.012, -1.012, 1.012]}>
          <meshBasicMaterial color="#b8dce0" wireframe transparent opacity={0.03} />
        </mesh>
      </group>

      {/* load hotspot on the medial joint line */}
      <mesh ref={hot} position={[-0.62, -0.12, 0.2]}>
        <sphereGeometry args={[0.055, 16, 16]} />
        <meshBasicMaterial color={m.glow} />
      </mesh>
      <mesh ref={halo} position={[-0.62, -0.12, 0.2]}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshBasicMaterial color={m.glow} transparent opacity={0.4} depthWrite={false} />
      </mesh>

      {/* flexion arc */}
      <mesh position={[0, -0.1, 0]} rotation={[0, Math.PI / 2, Math.PI * 0.5 + 0.02]}>
        <torusGeometry args={[2.35, 0.011, 8, 120, Math.PI * 0.22]} />
        <meshBasicMaterial color={m.glow} transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

export default function KneeHero({ fallback }: { fallback: React.ReactNode }) {
  return (
    <SceneShell
      label="Interactive 3D model of a knee joint slowly flexing, with a translucent muscle layer"
      settings={KNEE_CONFIG.lighting}
      fallback={fallback}
      camera={{ position: [0, 0, 11], fov: 32 }}
      className="size-full"
    >
      {({ pointer, reduced }) => <KneeModel pointer={pointer} reduced={reduced} />}
    </SceneShell>
  );
}
