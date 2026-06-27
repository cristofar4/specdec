"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/* Ambient drifting particle field */
function Particles({ count = 600 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 26;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 16;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.y = t * 0.02;
    ref.current.position.y = Math.sin(t * 0.2) * 0.4;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#6fa3d0" transparent opacity={0.55} sizeAttenuation />
    </points>
  );
}

/* Wireframe tower built from stacked box edges */
function WireframeTower() {
  const group = useRef<THREE.Group>(null);
  const floors = 14;

  const geo = useMemo(() => new THREE.BoxGeometry(2.4, 0.55, 2.4), []);
  const edges = useMemo(() => new THREE.EdgesGeometry(geo), [geo]);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y = t * 0.12 + state.pointer.x * 0.4;
    group.current.rotation.x = -0.12 + state.pointer.y * 0.12;
  });

  return (
    <group ref={group} position={[0, -0.4, 0]}>
      {Array.from({ length: floors }).map((_, i) => {
        const scale = 1 - i * 0.035;
        return (
          <lineSegments key={i} geometry={edges} position={[0, i * 0.62 - 4, 0]} scale={[scale, 1, scale]}>
            <lineBasicMaterial
              color={i % 4 === 0 ? "#ff6b1f" : "#4f86b8"}
              transparent
              opacity={0.5 - i * 0.012}
            />
          </lineSegments>
        );
      })}
      {/* crowning beacon */}
      <mesh position={[0, floors * 0.62 - 4, 0]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshBasicMaterial color="#ff8a4c" />
      </mesh>
    </group>
  );
}

/* Floating architectural fragments */
function FloatingShapes() {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.children.forEach((c, i) => {
      c.position.y += Math.sin(t * 0.6 + i) * 0.0025;
      c.rotation.x += 0.0015;
      c.rotation.z += 0.001;
    });
  });
  const items = [
    { p: [5.5, 2, -3], s: 0.7 },
    { p: [-6, 1.5, -2], s: 0.5 },
    { p: [4.5, -2.5, -4], s: 0.6 },
    { p: [-5, -2, -1], s: 0.4 },
  ];
  return (
    <group ref={ref}>
      {items.map((it, i) => (
        <mesh key={i} position={it.p as [number, number, number]} scale={it.s}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#11161b"
            emissive="#1f3c58"
            emissiveIntensity={0.6}
            roughness={0.4}
            metalness={0.7}
            wireframe
          />
        </mesh>
      ))}
    </group>
  );
}

function Rig() {
  const { camera } = useThree();
  useFrame((state) => {
    camera.position.x += (state.pointer.x * 1.2 - camera.position.x) * 0.04;
    camera.position.y += (state.pointer.y * 0.8 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function BlueprintScene({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden>
      <Canvas
        dpr={[1, 1.8]}
        camera={{ position: [0, 0, 11], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <fog attach="fog" args={["#0b0e11", 10, 22]} />
        <ambientLight intensity={0.6} />
        <pointLight position={[6, 6, 6]} intensity={40} color="#4f86b8" />
        <pointLight position={[-6, -4, 4]} intensity={26} color="#ff6b1f" />
        <Particles />
        <WireframeTower />
        <FloatingShapes />
        <Rig />
      </Canvas>
    </div>
  );
}
