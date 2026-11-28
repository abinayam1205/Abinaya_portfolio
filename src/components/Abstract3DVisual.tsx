import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function GyroscopeRings() {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const bead1Ref = useRef<THREE.Mesh>(null);
  const bead2Ref = useRef<THREE.Mesh>(null);
  const bead3Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // 1. Smooth planetary/gyroscopic rotations on varied axes
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x += delta * 0.22;
      ring1Ref.current.rotation.y += delta * 0.18;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * 0.28;
      ring2Ref.current.rotation.z += delta * 0.15;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.z -= delta * 0.35;
      ring3Ref.current.rotation.x += delta * 0.12;
    }

    // 2. Orbiting floating metallic beads
    if (bead1Ref.current) {
      const angle1 = t * 0.9;
      bead1Ref.current.position.set(
        Math.cos(angle1) * 1.6,
        Math.sin(angle1) * 0.8,
        Math.sin(angle1) * 1.4
      );
    }
    if (bead2Ref.current) {
      const angle2 = t * -1.2 + 2;
      bead2Ref.current.position.set(
        Math.cos(angle2) * 1.3,
        Math.sin(angle2) * 1.3,
        Math.cos(angle2) * 0.6
      );
    }
    if (bead3Ref.current) {
      const angle3 = t * 1.4 + 4;
      bead3Ref.current.position.set(
        Math.sin(angle3) * 0.9,
        Math.cos(angle3) * 0.9,
        Math.sin(angle3) * 0.9
      );
    }

    // 3. Subtle mouse parallax & scroll interaction
    if (groupRef.current) {
      const pointer = state.pointer;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.35,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.35,
        0.05
      );

      // Scroll reactive position
      const scrollY = typeof window !== "undefined" ? window.scrollY : 0;
      const scrollProgress = Math.min(1, scrollY / 700);
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        -scrollProgress * 0.8,
        0.05
      );
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, 1 - scrollProgress * 0.25, 0.05)
      );
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Outer Metallic Torus */}
      <mesh ref={ring1Ref} rotation={[0.6, 0.4, 0]}>
        <torusGeometry args={[1.65, 0.075, 32, 100]} />
        <meshStandardMaterial
          color="#a855f7"
          roughness={0.18}
          metalness={0.92}
          emissive="#3b0764"
          emissiveIntensity={0.28}
        />
      </mesh>

      {/* Middle Intersecting Metallic Torus */}
      <mesh ref={ring2Ref} rotation={[-0.5, 0.8, 0.6]}>
        <torusGeometry args={[1.3, 0.065, 32, 100]} />
        <meshStandardMaterial
          color="#c084fc"
          roughness={0.16}
          metalness={0.94}
          emissive="#4c1d95"
          emissiveIntensity={0.32}
        />
      </mesh>

      {/* Inner Tilted Torus */}
      <mesh ref={ring3Ref} rotation={[1.1, -0.3, 0.9]}>
        <torusGeometry args={[0.95, 0.055, 32, 100]} />
        <meshStandardMaterial
          color="#818cf8"
          roughness={0.2}
          metalness={0.88}
          emissive="#2e1065"
          emissiveIntensity={0.25}
        />
      </mesh>

      {/* Floating Metallic Orb Beads */}
      <mesh ref={bead1Ref}>
        <sphereGeometry args={[0.07, 24, 24]} />
        <meshStandardMaterial
          color="#f3e8ff"
          roughness={0.1}
          metalness={0.9}
          emissive="#d8b4fe"
          emissiveIntensity={0.6}
        />
      </mesh>

      <mesh ref={bead2Ref}>
        <sphereGeometry args={[0.055, 24, 24]} />
        <meshStandardMaterial
          color="#e0e7ff"
          roughness={0.1}
          metalness={0.9}
          emissive="#a78bfa"
          emissiveIntensity={0.6}
        />
      </mesh>

      <mesh ref={bead3Ref}>
        <sphereGeometry args={[0.045, 24, 24]} />
        <meshStandardMaterial
          color="#ffffff"
          roughness={0.1}
          metalness={0.95}
          emissive="#c084fc"
          emissiveIntensity={0.8}
        />
      </mesh>
    </group>
  );
}

export default function Abstract3DVisual() {
  return (
    <div className="relative w-full h-[340px] sm:h-[420px] lg:h-[480px] flex items-center justify-center">
      {/* Background Soft Purple Aura */}
      <div className="absolute inset-0 bg-radial from-purple-600/18 via-violet-900/10 to-transparent blur-2xl pointer-events-none rounded-full" />

      <Canvas
        camera={{ position: [0, 0, 4.6], fov: 45 }}
        dpr={[1, 1.75]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      >
        <ambientLight intensity={0.5} color="#e9d5ff" />
        <directionalLight position={[4, 5, 4]} intensity={2.6} color="#ffffff" />
        <pointLight position={[-4, -3, 2]} intensity={2.0} color="#a855f7" />
        <pointLight position={[0, 4, -3]} intensity={1.6} color="#6366f1" />
        <GyroscopeRings />
      </Canvas>
    </div>
  );
}

