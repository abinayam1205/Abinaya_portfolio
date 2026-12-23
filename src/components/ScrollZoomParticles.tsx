import { useEffect, useRef } from "react";
import * as THREE from "three";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger);

const VERTEX_SHADER = `
  attribute float aSize;
  attribute float aOpacity;
  attribute float aSoftness;
  attribute vec3 aColor;

  uniform float uPixelRatio;
  uniform vec2 uMouse;
  uniform float uWarpStretch;

  varying float vOpacity;
  varying float vSoftness;
  varying vec3 vColor;
  varying float vStretch;

  void main() {
    vec3 pos = position;

    // Near particles (closer to z = 10) shift gently with mouse parallax
    float depthFactor = clamp((pos.z + 50.0) / 60.0, 0.0, 1.0);
    pos.x += uMouse.x * depthFactor * 1.2;
    pos.y += uMouse.y * depthFactor * 0.8;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float dist = max(1.0, -mvPosition.z);
    float perspectiveSize = aSize * (200.0 / dist) * uPixelRatio;

    // Subtle size boost during fast scroll/warp
    gl_PointSize = clamp(perspectiveSize * (1.0 + uWarpStretch * 0.2), 1.0, 80.0);

    // Fade in from far end (-50) and fade out as it passes the viewer (z > 4)
    float farFade = smoothstep(-50.0, -38.0, pos.z);
    float nearFade = 1.0 - smoothstep(4.0, 10.0, pos.z);

    vOpacity = aOpacity * farFade * nearFade;
    vSoftness = aSoftness;
    vColor = aColor;
    vStretch = uWarpStretch;
  }
`;

const FRAGMENT_SHADER = `
  varying float vOpacity;
  varying float vSoftness;
  varying vec3 vColor;
  varying float vStretch;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);

    // Subtle radial/vertical motion-blur stretch proportional to scroll velocity
    uv.y /= (1.0 + vStretch * 0.85);

    float d = length(uv) * 2.0;
    if (d > 1.0) discard;

    // Softness controls sharp sparkles vs large blurry bokeh orbs
    float power = mix(3.4, 1.15, vSoftness);
    float glow = pow(max(0.0, 1.0 - d), power);

    // Muted core so darker violet dots stay rich and visible without blowing out
    float core = smoothstep(0.45, 0.0, d) * (1.0 - vSoftness * 0.7) * 0.22;
    float alpha = (glow + core) * vOpacity;

    gl_FragColor = vec4(vColor, alpha);
  }
`;

export default function ScrollZoomParticles() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 60 : 160;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 10;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Deeper, darker violet palette so dots are clearly visible without looking bright/white
    const palette = [
      new THREE.Color("#6B21A8"),
      new THREE.Color("#7E22CE"),
      new THREE.Color("#9333EA"),
      new THREE.Color("#A855F7"),
      new THREE.Color("#581C87"),
      new THREE.Color("#C084FC"),
    ];

    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const opacities = new Float32Array(count);
    const softnesses = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    const driftSpeeds = new Float32Array(count);
    const swayPhases = new Float32Array(count);
    const baseXs = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const x = (Math.random() - 0.5) * 56;
      const y = (Math.random() - 0.5) * 40;
      const z = -50 + Math.random() * 60; // -50 to +10

      positions[i3] = x;
      positions[i3 + 1] = y;
      positions[i3 + 2] = z;

      baseXs[i] = x;
      swayPhases[i] = Math.random() * Math.PI * 2;
      driftSpeeds[i] = 0.25 + Math.random() * 0.45;

      const roll = Math.random();
      if (roll < 0.08) {
        // Soft deep-violet background orbs
        sizes[i] = 3.2 + Math.random() * 2.8;
        opacities[i] = 0.16 + Math.random() * 0.12;
        softnesses[i] = 0.92;
        const orbColor = new THREE.Color("#7E22CE");
        colors[i3] = orbColor.r;
        colors[i3 + 1] = orbColor.g;
        colors[i3 + 2] = orbColor.b;
      } else if (roll < 0.35) {
        // Visible medium deep-violet bokeh dots
        sizes[i] = 1.4 + Math.random() * 1.4;
        opacities[i] = 0.35 + Math.random() * 0.25;
        softnesses[i] = 0.55;
        const c = palette[Math.floor(Math.random() * 5)];
        colors[i3] = c.r;
        colors[i3 + 1] = c.g;
        colors[i3 + 2] = c.b;
      } else {
        // Crisp visible darker-violet dots
        sizes[i] = 0.7 + Math.random() * 0.75;
        opacities[i] = 0.45 + Math.random() * 0.30;
        softnesses[i] = 0.18;
        const c = palette[Math.floor(Math.random() * palette.length)];
        colors[i3] = c.r;
        colors[i3 + 1] = c.g;
        colors[i3 + 2] = c.b;
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute("aOpacity", new THREE.BufferAttribute(opacities, 1));
    geometry.setAttribute("aSoftness", new THREE.BufferAttribute(softnesses, 1));
    geometry.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));

    const uniforms = {
      uPixelRatio: { value: pixelRatio },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uWarpStretch: { value: 0 },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Mouse, scroll, warp & visibility state
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    let lastScrollY = window.scrollY;
    let targetScrollDelta = 0;
    let smoothedZoomSpeed = 0;
    let warpBoost = 0;
    let isPaused = document.hidden;

    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      if (prefersReducedMotion) return;
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;

      // Boost speed when inside #projects section
      const projectsEl = document.getElementById("projects");
      let sectionMultiplier = 1.0;
      if (projectsEl) {
        const rect = projectsEl.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          sectionMultiplier = 2.2;
        }
      }

      targetScrollDelta += delta * 0.02 * sectionMultiplier;
    };

    const onWarp = () => {
      if (prefersReducedMotion) return;
      warpBoost = 1.0;
    };

    const onVisibilityChange = () => {
      isPaused = document.hidden;
    };

    const onResize = () => {
      const pr = Math.min(window.devicePixelRatio || 1, 2);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(pr);
      renderer.setSize(window.innerWidth, window.innerHeight);
      uniforms.uPixelRatio.value = pr;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("portfolio:warp", onWarp);
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("resize", onResize);

    let animId = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      animId = requestAnimationFrame(animate);
      if (isPaused) {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = now * 0.001;

      // Smooth mouse parallax
      currentMouseX += (targetMouseX - currentMouseX) * 0.06;
      currentMouseY += (targetMouseY - currentMouseY) * 0.06;
      uniforms.uMouse.value.set(currentMouseX, currentMouseY);

      // Smooth scroll zoom + warp burst with 0.08 damping
      const combinedTarget = prefersReducedMotion ? 0 : targetScrollDelta + warpBoost;
      smoothedZoomSpeed += (combinedTarget - smoothedZoomSpeed) * 0.08;
      targetScrollDelta *= 0.85;
      warpBoost *= 0.9;

      uniforms.uWarpStretch.value = Math.min(
        1.5,
        Math.abs(smoothedZoomSpeed) * 0.85
      );

      const posAttr = geometry.getAttribute("position") as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;

        // Idle upward drift + gentle horizontal sway
        arr[i3 + 1] += driftSpeeds[i] * dt;
        arr[i3] = baseXs[i] + Math.sin(elapsed * 0.6 + swayPhases[i]) * 0.45;

        if (arr[i3 + 1] > 20) arr[i3 + 1] = -20;

        // Endless Z-axis travel (forward on scroll down, backward on scroll up)
        if (!prefersReducedMotion) {
          arr[i3 + 2] += smoothedZoomSpeed;
          if (arr[i3 + 2] > 10) {
            arr[i3 + 2] = -50 + ((arr[i3 + 2] - 10) % 60);
          } else if (arr[i3 + 2] < -50) {
            arr[i3 + 2] = 10 - ((-50 - arr[i3 + 2]) % 60);
          }
        }
      }

      posAttr.needsUpdate = true;
      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("portfolio:warp", onWarp);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
      style={{
        background:
          "radial-gradient(ellipse 70% 60% at 50% 45%, #0B0715 0%, #05020D 75%)",
      }}
    />
  );
}
