import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";

// Deterministic Pseudo-Random Generator for Pure, Reproducible Texture Generation
function seededRandom(seed: number) {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

// 1. Refined Saturn Surface Texture (Harmonized Blue-Purple & Violet Palette)
function createSaturnTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  // Planetary latitude gradient: Deep cosmic indigo/blue poles blending into royal violet & purple equator
  const gradient = ctx.createLinearGradient(0, 0, 0, 512);
  gradient.addColorStop(0.0, "#060719"); // North polar shadow (deep indigo-black)
  gradient.addColorStop(0.12, "#0e0d30"); // High-latitude dark indigo
  gradient.addColorStop(0.24, "#1a1244"); // Deep violet-indigo
  gradient.addColorStop(0.36, "#2e155b"); // Royal purple belt
  gradient.addColorStop(0.46, "#4a197e"); // Sub-equatorial vivid violet
  gradient.addColorStop(0.5, "#5b21b6"); // Equatorial bright purple zone
  gradient.addColorStop(0.54, "#4a197e"); // Sub-equatorial vivid violet
  gradient.addColorStop(0.64, "#2e155b"); // Royal purple belt
  gradient.addColorStop(0.76, "#1a1244"); // Deep violet-indigo
  gradient.addColorStop(0.88, "#0e0d30"); // High-latitude dark indigo
  gradient.addColorStop(1.0, "#060719"); // South polar shadow

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1024, 512);

  // Atmospheric laminar flow bands (stratified cloud decks with subtle blue-violet shifts)
  for (let i = 0; i < 40; i++) {
    const y = seededRandom(i * 19) * 512;
    const h = 2 + seededRandom(i * 31) * 12;
    const isBlueTint = i % 3 === 0;
    const opacity = 0.04 + seededRandom(i * 43) * 0.09;
    ctx.fillStyle = isBlueTint
      ? `rgba(165, 180, 252, ${opacity.toFixed(3)})` // Ice/blue-lavender atmospheric haze
      : `rgba(216, 180, 254, ${opacity.toFixed(3)})`; // Warm purple-lavender band
    ctx.fillRect(0, y, 1024, h);
  }

  // Soft atmospheric cloud turbulence along equatorial storm belts
  for (let i = 0; i < 22; i++) {
    const x = seededRandom(i * 53) * 1024;
    const y = 190 + seededRandom(i * 67) * 132;
    const r = 20 + seededRandom(i * 79) * 40;
    const opacity = 0.03 + seededRandom(i * 89) * 0.07;
    ctx.fillStyle = `rgba(192, 132, 252, ${opacity.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

// 2. Realistic Multi-Banded Ring Texture with Cassini Division & Microscopic Ringlets
function createSaturnRingTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;

  // Radial density profile:
  // Inner transparent -> C-ring (faint blue-violet) -> B-ring (dense & bright) -> Cassini gap -> A-ring -> Encke -> Outer edge
  const grad = ctx.createLinearGradient(0, 0, 1024, 0);
  grad.addColorStop(0.0, "rgba(99, 102, 241, 0.0)"); // Inner boundary
  grad.addColorStop(0.06, "rgba(129, 140, 248, 0.15)"); // Inner C Ring (subtle sapphire)
  grad.addColorStop(0.18, "rgba(168, 85, 247, 0.35)"); // C-Ring to B-Ring transition
  grad.addColorStop(0.3, "rgba(192, 132, 252, 0.72)"); // Main B Ring
  grad.addColorStop(0.48, "rgba(233, 213, 255, 0.88)"); // Bright outer edge of B Ring
  grad.addColorStop(0.53, "rgba(5, 1, 20, 0.02)"); // Cassini Division (sharp transparent gap)
  grad.addColorStop(0.6, "rgba(168, 85, 247, 0.68)"); // Inner A Ring
  grad.addColorStop(0.78, "rgba(147, 51, 234, 0.52)"); // Mid A Ring
  grad.addColorStop(0.86, "rgba(129, 140, 248, 0.3)"); // Encke division area
  grad.addColorStop(0.96, "rgba(168, 85, 247, 0.12)"); // F Ring hairline
  grad.addColorStop(1.0, "rgba(147, 51, 234, 0.0)"); // Outer edge

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 64);

  // Microscopic concentric ringlets for realistic light refraction & physical grain
  for (let i = 0; i < 90; i++) {
    const x = Math.floor(seededRandom(i * 97) * 1024);
    if (x > 530 && x < 560) continue; // Keep Cassini division clean and dark
    const alpha = 0.03 + seededRandom(i * 103) * 0.09;
    ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
    ctx.fillRect(x, 0, 1, 64);
  }

  return new THREE.CanvasTexture(canvas);
}

// Module-level cached textures for optimal performance
const cachedSaturnTexture = createSaturnTexture();
const cachedRingTexture = createSaturnRingTexture();

// Global smooth pointer tracker (works seamlessly even when Canvas parent has pointer-events-none)
const globalPointer = {
  currentX: 0,
  currentY: 0,
  targetX: 0,
  targetY: 0,
};

if (typeof window !== "undefined") {
  window.addEventListener(
    "pointermove",
    (e) => {
      globalPointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      globalPointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    },
    { passive: true }
  );
}

// ============================================================
// SATURN PLANET (SOLO CELESTIAL OBJECT - NO EXTRA BODIES)
// ============================================================
function SaturnPlanet({ isMobile }: { isMobile: boolean }) {
  const outerGroupRef = useRef<THREE.Group>(null);
  const tiltGroupRef = useRef<THREE.Group>(null);
  const planetMeshRef = useRef<THREE.Mesh>(null);
  const ringMeshRef = useRef<THREE.Mesh>(null);

  // Position: Framed on the right side on desktop, centered on mobile
  const initialPos = useMemo<[number, number, number]>(() => {
    return isMobile ? [0, -0.4, -0.6] : [2.55, -0.1, 0];
  }, [isMobile]);

  const planetRadius = isMobile ? 1.4 : 1.9;

  useFrame((_, delta) => {
    // Smooth damped pointer interpolation
    globalPointer.currentX = THREE.MathUtils.lerp(
      globalPointer.currentX,
      globalPointer.targetX,
      0.05
    );
    globalPointer.currentY = THREE.MathUtils.lerp(
      globalPointer.currentY,
      globalPointer.targetY,
      0.05
    );

    // 1. Slow, realistic planetary axial rotation
    if (planetMeshRef.current) {
      planetMeshRef.current.rotation.y += delta * 0.07;
    }

    // 2. Slow ring particle drift
    if (ringMeshRef.current) {
      ringMeshRef.current.rotation.z -= delta * 0.015;
    }

    // 3. Subtle mouse-responsive 3D movement & parallax tilt
    if (tiltGroupRef.current) {
      tiltGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        tiltGroupRef.current.rotation.y,
        0.18 + globalPointer.currentX * 0.12,
        0.04
      );
      tiltGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        tiltGroupRef.current.rotation.x,
        0.44 - globalPointer.currentY * 0.08,
        0.04
      );
    }

    // 4. Smooth scroll departure: Saturn smoothly ascends and drifts out of view as user leaves Hero
    if (outerGroupRef.current) {
      const scrollY = typeof window !== "undefined" ? window.scrollY : 0;
      const viewportH = typeof window !== "undefined" ? window.innerHeight : 800;
      const scrollRatio = Math.min(1.4, Math.max(0, scrollY / (viewportH * 0.8)));

      const targetY = initialPos[1] + scrollRatio * 4.4;
      const targetX = initialPos[0] + scrollRatio * 1.8;
      const targetZ = initialPos[2] - scrollRatio * 2.4;
      const targetScale = Math.max(0.12, 1 - scrollRatio * 0.4);

      outerGroupRef.current.position.y = THREE.MathUtils.lerp(
        outerGroupRef.current.position.y,
        targetY,
        0.07
      );
      outerGroupRef.current.position.x = THREE.MathUtils.lerp(
        outerGroupRef.current.position.x,
        targetX,
        0.07
      );
      outerGroupRef.current.position.z = THREE.MathUtils.lerp(
        outerGroupRef.current.position.z,
        targetZ,
        0.07
      );
      outerGroupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(outerGroupRef.current.scale.x, targetScale, 0.07)
      );
    }
  });

  return (
    <group ref={outerGroupRef} position={initialPos}>
      {/* Saturn's actual axial tilt (~26.7 degrees) */}
      <group ref={tiltGroupRef} rotation={[0.44, 0.18, -0.32]}>
        {/* Main Saturn Sphere (Harmonized Blue-Purple Appearance) */}
        <mesh ref={planetMeshRef}>
          <sphereGeometry args={[planetRadius, 64, 64]} />
          <meshStandardMaterial
            map={cachedSaturnTexture}
            roughness={0.65}
            metalness={0.12}
            emissive={new THREE.Color("#190c3a")}
            emissiveIntensity={0.24}
          />
        </mesh>

        {/* Delicate Violet Atmospheric Rayleigh Shell (Soft rim blend into space void) */}
        <mesh scale={1.035}>
          <sphereGeometry args={[planetRadius, 48, 48]} />
          <meshStandardMaterial
            color="#a855f7"
            transparent
            opacity={0.14}
            blending={THREE.AdditiveBlending}
            side={THREE.BackSide}
          />
        </mesh>

        {/* Realistic Multi-Banded Saturn Ring Disc */}
        <mesh ref={ringMeshRef} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[planetRadius * 1.34, planetRadius * 2.38, 128]} />
          <meshStandardMaterial
            map={cachedRingTexture}
            transparent
            opacity={0.88}
            side={THREE.DoubleSide}
            blending={THREE.NormalBlending}
            roughness={0.3}
            metalness={0.15}
            depthWrite={false}
          />
        </mesh>
      </group>
    </group>
  );
}

// ============================================================
// MAIN SPACE SCENE
// ============================================================
export default function SpaceScene() {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 1024;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.75]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        {/* Harmonized Violet Atmospheric Lighting */}
        <ambientLight intensity={0.42} color="#818cf8" />

        {/* Sun Directional Light (Sharp rim lighting & day/night terminator) */}
        <directionalLight
          position={[-6.5, 3.8, 5.0]}
          intensity={2.3}
          color="#fdf4ff"
        />

        {/* Soft Violet Back-Reflection Light (Realistic ring & limb ambient glow) */}
        <pointLight position={[5.5, -2.5, 3.0]} intensity={1.5} color="#9333ea" />

        {/* Sparse, Elegant Distant Starfield (No dense clutter) */}
        <Stars
          radius={55}
          depth={45}
          count={isMobile ? 600 : 1250}
          factor={3.2}
          saturation={0.25}
          fade
          speed={0.4}
        />

        {/* Saturn Planet (Only Main Celestial 3D Object) */}
        <SaturnPlanet isMobile={isMobile} />
      </Canvas>
    </div>
  );
}