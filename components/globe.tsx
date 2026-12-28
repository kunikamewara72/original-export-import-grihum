"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, useTexture } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function Earth() {
  const group = useRef<THREE.Group>(null);
  const earthTexture = useTexture("/images/earth-countries.webp");
  earthTexture.colorSpace = THREE.SRGBColorSpace;
  earthTexture.anisotropy = 8;

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.045;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.14) * 0.025;
  });

  return (
    <group ref={group} rotation={[0.08, -0.42, 0.02]}>
      <mesh>
        <sphereGeometry args={[1.85, 128, 96]} />
        <meshStandardMaterial map={earthTexture} metalness={0.08} roughness={0.82} />
      </mesh>
      <mesh scale={1.018}>
        <sphereGeometry args={[1.85, 96, 72]} />
        <meshBasicMaterial color="#7dbb90" transparent opacity={0.1} side={THREE.BackSide} />
      </mesh>
      <TradeArcs />
    </group>
  );
}
function TradeArcs() {
  const routes: [number, number, number][] = [[-1.15, 0.55, 0.45], [1.15, 0.2, 0.7], [-0.55, -0.45, 1.35], [0.4, 0.9, -0.8]];
  return (
    <group>
      {routes.map((point, index) => {
        const start = new THREE.Vector3(...point).normalize().multiplyScalar(1.9);
        const end = new THREE.Vector3(-point[2], point[1] * 0.35, point[0]).normalize().multiplyScalar(1.9);
        const middle = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(2.42);
        const curve = new THREE.QuadraticBezierCurve3(start, middle, end);
        return (
          <mesh key={index}>
            <tubeGeometry args={[curve, 48, 0.006, 5, false]} />
            <meshBasicMaterial color="#d7b67c" transparent opacity={0.48} />
          </mesh>
        );
      })}
    </group>
  );
}

export default function Globe() {
  return (
    <div className="globe-canvas" aria-label="Slowly rotating 3D Earth with country borders">
      <Canvas camera={{ position: [0, 0, 5.6], fov: 39 }} dpr={[1, 1.6]} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={1.15} />
        <pointLight position={[3, 3, 4]} intensity={5} color="#e8d0a4" />
        <pointLight position={[-4, -1, 1]} intensity={2.5} color="#31775b" />
        <Suspense fallback={null}>
          <Stars radius={80} depth={45} count={1000} factor={2} saturation={0} fade speed={0.3} />
          <Earth />
        </Suspense>
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.2} rotateSpeed={0.4} />
      </Canvas>
    </div>
  );
}
