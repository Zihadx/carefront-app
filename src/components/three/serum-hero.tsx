"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";

import { SceneShell } from "@/components/three/scene-shell";

/**
 * Maison Aesthetics hero visual — a procedural frosted-glass serum bottle with
 * amber serum, a rose-gold collar, a rubber dropper bulb, floating droplets
 * and a rose-gold orbit ring. All geometry is generated, so no model file can
 * fail to load. To use a licensed GLB, replace <SerumModel /> with a drei
 * `useGLTF` model and keep the same props.
 */
export const SERUM_CONFIG = {
  lighting: { key: "#fff3ea", fill: "#f3c9b8", rim: "#ffd9c4", dpr: [1, 1.75] as [number, number] },
  materials: { glass: "#fbeee7", serum: "#e9b48c", rose: "#d9a58f", bulb: "#3a1f27" },
};

function lathePoints(pts: [number, number][], n = 90) {
  const curve = new THREE.SplineCurve(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  return curve.getPoints(n);
}

const DROPS: { r: number; a: number; y: number; s: number; p: number }[] = [
  { r: 1.55, a: 0.4, y: 0.9, s: 0.16, p: 0 },
  { r: 1.7, a: 2.3, y: -0.5, s: 0.11, p: 1.4 },
  { r: 1.45, a: 3.9, y: 0.2, s: 0.09, p: 2.6 },
  { r: 1.8, a: 5.2, y: 1.3, s: 0.13, p: 3.9 },
  { r: 1.35, a: 1.2, y: -1.2, s: 0.08, p: 5.1 },
];

function SerumModel({
  pointer,
  reduced,
}: {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  reduced: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const drops = useRef<(THREE.Mesh | null)[]>([]);
  const m = SERUM_CONFIG.materials;
  const seg = typeof window !== "undefined" && window.innerWidth < 768 ? 48 : 96;

  const body = useMemo(
    () =>
      new THREE.LatheGeometry(
        lathePoints([[0.001, -1.2], [0.45, -1.18], [0.7, -1.05], [0.75, -0.7], [0.75, 0.35], [0.67, 0.62], [0.42, 0.8], [0.28, 0.88], [0.28, 1.08]]),
        seg
      ),
    [seg]
  );
  const liquid = useMemo(
    () => new THREE.LatheGeometry(lathePoints([[0.001, -1.1], [0.4, -1.08], [0.62, -0.95], [0.67, -0.7], [0.67, 0.12], [0.001, 0.12]], 60), seg),
    [seg]
  );

  useFrame((state, dt) => {
    const t = reduced ? 0 : state.clock.elapsedTime;
    const g = group.current;
    if (g) {
      const px = reduced ? 0 : pointer.current.x;
      const py = reduced ? 0 : pointer.current.y;
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, 0.35 + Math.sin(t * 0.3) * 0.4 + px * 0.4, 3, dt);
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, py * 0.1, 3, dt);
      g.position.y = Math.sin(t * 0.7) * 0.07;
    }
    if (ring.current) ring.current.rotation.z = t * 0.1;
    drops.current.forEach((d, i) => {
      if (!d) return;
      const c = DROPS[i];
      const a = c.a + t * (0.18 + i * 0.03);
      d.position.set(Math.cos(a) * c.r, c.y + Math.sin(t * 0.9 + c.p) * 0.12, Math.sin(a) * c.r * 0.7);
    });
  });

  return (
    <group ref={group} position={[0, -0.15, 0]} scale={0.95}>
      {/* serum */}
      <mesh geometry={liquid}>
        <meshPhysicalMaterial color={m.serum} emissive="#b8744a" emissiveIntensity={0.25} roughness={0.15} transmission={0.35} thickness={1} ior={1.33} />
      </mesh>
      {/* frosted glass body */}
      <mesh geometry={body}>
        <meshPhysicalMaterial color={m.glass} roughness={0.12} transmission={0.92} thickness={0.7} ior={1.5} clearcoat={1} clearcoatRoughness={0.05} envMapIntensity={1.4} attenuationColor="#f3cdb9" attenuationDistance={3} />
      </mesh>
      {/* pipette */}
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[0.045, 0.045, 2.1, 20]} />
        <meshPhysicalMaterial color="#ffffff" transmission={0.9} roughness={0.05} thickness={0.2} />
      </mesh>
      {/* rose-gold collar */}
      <mesh position={[0, 1.15, 0]}>
        <cylinderGeometry args={[0.34, 0.36, 0.32, seg]} />
        <meshStandardMaterial color={m.rose} metalness={1} roughness={0.2} />
      </mesh>
      <mesh position={[0, 1.34, 0]}>
        <cylinderGeometry args={[0.3, 0.34, 0.08, seg]} />
        <meshStandardMaterial color="#f0c6b0" metalness={1} roughness={0.18} />
      </mesh>
      {/* rubber bulb */}
      <mesh position={[0, 1.78, 0]}>
        <capsuleGeometry args={[0.2, 0.5, 10, 28]} />
        <meshPhysicalMaterial color={m.bulb} roughness={0.45} sheen={1} sheenColor="#a46a7a" />
      </mesh>

      {/* orbit ring */}
      <mesh ref={ring} rotation={[Math.PI / 2.5, 0.25, 0]}>
        <torusGeometry args={[1.75, 0.014, 16, 220]} />
        <meshStandardMaterial color={m.rose} metalness={1} roughness={0.22} />
      </mesh>

      {/* floating droplets */}
      {DROPS.map((d, i) => (
        <mesh key={i} ref={(el) => { drops.current[i] = el; }} scale={d.s * 4.2}>
          <sphereGeometry args={[0.25, 32, 32]} />
          {i % 2 ? (
            <meshPhysicalMaterial color="#f7e3d8" transmission={0.95} roughness={0.05} thickness={0.5} ior={1.4} />
          ) : (
            <meshStandardMaterial color={m.rose} metalness={1} roughness={0.15} />
          )}
        </mesh>
      ))}

      <Sparkles count={22} scale={[3.4, 4.2, 2.6]} size={2.4} speed={0.22} color="#ffdcc9" opacity={0.85} />
    </group>
  );
}

export default function SerumHero({ fallback }: { fallback: React.ReactNode }) {
  return (
    <SceneShell
      label="Interactive 3D model of a frosted glass serum bottle with floating droplets"
      settings={SERUM_CONFIG.lighting}
      fallback={fallback}
      camera={{ position: [0, 0.2, 8.6], fov: 32 }}
      className="size-full"
    >
      {({ pointer, reduced }) => <SerumModel pointer={pointer} reduced={reduced} />}
    </SceneShell>
  );
}
