"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";

export interface SceneSettings {
  /** Warm (Luma) vs cool (Motion) studio lighting. */
  key: string;
  fill: string;
  rim: string;
  dpr: [number, number];
}

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Shared 3D shell: lazy, WebGL-checked, reduced-motion aware, and paused
 * when off-screen. Renders `fallback` (a static image/gradient) whenever WebGL
 * is unavailable, so the hero is never an empty canvas.
 * Lighting is procedural (Lightformers) — no HDR files are fetched.
 */
export function SceneShell({
  children,
  settings,
  fallback,
  camera = { position: [0, 0, 6], fov: 32 },
  className,
  label,
}: {
  children: (ctx: { pointer: React.MutableRefObject<{ x: number; y: number }>; reduced: boolean }) => React.ReactNode;
  settings: SceneSettings;
  fallback: React.ReactNode;
  camera?: { position: [number, number, number]; fov: number };
  className?: string;
  label: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [ok, setOk] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    // Deferred so the first paint is never blocked by 3D.
    const t = window.setTimeout(() => {
      setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      setOk(webglAvailable());
    }, 0);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.01 });
    io.observe(el);
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      pointer.current.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      pointer.current.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div ref={wrap} className={className} role="img" aria-label={label}>
      {ok ? (
        <Canvas
          dpr={settings.dpr}
          camera={camera}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          frameloop={visible && !reduced ? "always" : "demand"}
          style={{ background: "transparent" }}
          onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.35} />
            <directionalLight position={[3, 4, 5]} intensity={2.2} color={settings.key} />
            <directionalLight position={[-4, 1, 3]} intensity={1.1} color={settings.fill} />
            <directionalLight position={[0, 3, -5]} intensity={2.4} color={settings.rim} />
            <Environment resolution={256}>
              <Lightformer form="rect" intensity={3} color={settings.key} position={[0, 5, 3]} scale={[8, 3, 1]} />
              <Lightformer form="rect" intensity={1.6} color={settings.fill} position={[-5, 0, 2]} scale={[3, 6, 1]} />
              <Lightformer form="ring" intensity={1.4} color={settings.rim} position={[4, 1, -3]} scale={4} />
            </Environment>
            {children({ pointer, reduced })}
          </Suspense>
        </Canvas>
      ) : (
        fallback
      )}
    </div>
  );
}
