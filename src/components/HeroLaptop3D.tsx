import { useRef, useEffect } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";
import { Sparkles, Terminal, Code2, Globe } from "lucide-react";

export default function HeroLaptop3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse parallax motion values with smooth spring physics
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(mouseY, { stiffness: 120, damping: 20 });
  const rotateY = useSpring(mouseX, { stiffness: 120, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const y = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

      // Clamp and assign rotation angles (-12 to 12 degrees)
      mouseX.set(Math.max(-1, Math.min(1, x)) * 10);
      mouseY.set(Math.max(-1, Math.min(1, y)) * -10);
    };

    const handleMouseLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [mouseX, mouseY]);

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[540px] xl:max-w-[580px] aspect-[4/3] flex items-center justify-center select-none"
      style={{ perspective: 1200 }}
    >
      {/* Background Soft Purple & Violet Ambient Glows */}
      <div className="absolute inset-0 bg-radial from-purple-600/20 via-violet-900/10 to-transparent blur-3xl pointer-events-none rounded-full" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-indigo-600/15 blur-2xl pointer-events-none rounded-full" />

      {/* Floating 3D Laptop Group */}
      <motion.div
        animate={{
          y: [-7, 7, -7],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full flex flex-col items-center justify-center"
      >
        {/* =========================================================
            LAPTOP DISPLAY (TOP SHELL / SCREEN)
            ========================================================= */}
        <div
          className="relative w-[92%] sm:w-[90%] aspect-[16/10] rounded-t-2xl rounded-b-sm bg-[#0d0722] border-2 border-purple-500/40 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_35px_rgba(168,85,247,0.25)] flex flex-col overflow-hidden"
          style={{ transform: "rotateX(2deg)", transformOrigin: "bottom" }}
        >
          {/* Top Window Bezel with Webcam Notch */}
          <div className="h-6 sm:h-7 px-3 bg-[#080317] border-b border-purple-500/20 flex items-center justify-between z-20">
            {/* macOS Window Controls */}
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]/90" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]/90" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]/90" />
            </div>

            {/* Active Editor Tab */}
            <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-t-md bg-[#12082e] border-t border-x border-purple-500/30 text-[10px] sm:text-[11px] font-mono-tag text-purple-200">
              <Code2 size={12} className="text-purple-400" />
              <span>developer.py</span>
            </div>

            {/* Live Status Indicator */}
            <div className="flex items-center gap-1.5 text-[10px] font-mono-tag text-purple-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="hidden sm:inline">LIVE</span>
            </div>
          </div>

          {/* Screen Content: Split Editor + Live Web Preview */}
          <div className="flex-1 grid grid-cols-12 bg-[#09041a] overflow-hidden relative">
            {/* Glass Screen Specular Glare Reflection */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-purple-400/[0.08] pointer-events-none z-10" />

            {/* Left Pane (7 cols): VS Code Syntax-Highlighted Code Editor */}
            <div className="col-span-7 p-3 sm:p-4 font-mono-tag text-[9px] sm:text-[11px] leading-relaxed text-slate-300 border-r border-purple-500/20 flex flex-col justify-center">
              <div className="flex gap-2 text-slate-500">
                <span className="text-purple-400/80">01</span>
                <span><span className="text-purple-400">class</span> <span className="text-yellow-300">SoftwareEngineer</span>:</span>
              </div>
              <div className="flex gap-2 text-slate-500">
                <span className="text-purple-400/80">02</span>
                <span className="pl-2 sm:pl-3"><span className="text-purple-400">def</span> <span className="text-blue-400">__init__</span>(self):</span>
              </div>
              <div className="flex gap-2 text-slate-500">
                <span className="text-purple-400/80">03</span>
                <span className="pl-4 sm:pl-6 text-slate-300">self.name = <span className="text-emerald-300">"Abinaya"</span></span>
              </div>
              <div className="flex gap-2 text-slate-500">
                <span className="text-purple-400/80">04</span>
                <span className="pl-4 sm:pl-6 text-slate-300">self.role = <span className="text-emerald-300">"CSE Student"</span></span>
              </div>
              <div className="flex gap-2 text-slate-500">
                <span className="text-purple-400/80">05</span>
                <span className="pl-4 sm:pl-6 text-slate-300">self.stack = [<span className="text-cyan-300">"Python"</span>, <span className="text-cyan-300">"Java"</span>, <span className="text-cyan-300">"AI"</span>]</span>
              </div>
              <div className="flex gap-2 text-slate-500">
                <span className="text-purple-400/80">06</span>
                <span className="pl-2 sm:pl-3"><span className="text-purple-400">def</span> <span className="text-blue-400">build_future</span>(self):</span>
              </div>
              <div className="flex gap-2 text-slate-500">
                <span className="text-purple-400/80">07</span>
                <span className="pl-4 sm:pl-6 text-purple-300"><span className="text-purple-400">return</span> <span className="text-emerald-300">"Impactful Software"</span></span>
              </div>
            </div>

            {/* Right Pane (5 cols): Live Interactive Web Preview */}
            <div className="col-span-5 p-2 sm:p-3 bg-[#0d0724]/90 flex flex-col justify-between">
              {/* Mini Website Header */}
              <div>
                <div className="flex items-center justify-between pb-1.5 border-b border-purple-500/20 mb-2">
                  <div className="flex items-center gap-1 text-[8px] sm:text-[9px] font-mono-tag text-purple-300 font-bold">
                    <Sparkles size={8} className="text-purple-400" />
                    <span>abinaya.dev</span>
                  </div>
                  <Globe size={10} className="text-slate-400" />
                </div>

                {/* Mini Website Hero Mockup */}
                <div className="p-1.5 sm:p-2 rounded-lg bg-purple-950/40 border border-purple-500/25 mb-1.5">
                  <div className="w-10 h-1.5 rounded-full bg-purple-400/50 mb-1" />
                  <div className="text-[9px] sm:text-[10px] font-bold text-white font-heading leading-tight">
                    Hello, I'm Abinaya
                  </div>
                  <div className="text-[7px] sm:text-[8px] text-purple-300 font-mono-tag">
                    Computer Science Engineer
                  </div>
                </div>

                {/* Mini Metric Cards */}
                <div className="grid grid-cols-2 gap-1">
                  <div className="p-1 rounded bg-black/40 border border-purple-500/15 text-center">
                    <div className="text-[8px] sm:text-[9px] font-bold text-purple-300">B.E.</div>
                    <div className="text-[6px] text-slate-400">2028</div>
                  </div>
                  <div className="p-1 rounded bg-black/40 border border-purple-500/15 text-center">
                    <div className="text-[8px] sm:text-[9px] font-bold text-emerald-400">100%</div>
                    <div className="text-[6px] text-slate-400">Active</div>
                  </div>
                </div>
              </div>

              {/* Mini Terminal Output Bottom Bar */}
              <div className="px-1.5 py-1 rounded bg-black/60 border border-purple-500/20 text-[7px] sm:text-[8px] font-mono-tag text-emerald-300 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Build Passed: 0 Errors</span>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================
            LAPTOP BASE / KEYBOARD CHASSIS
            ========================================================= */}
        <div className="relative w-full h-5 sm:h-6 bg-gradient-to-b from-[#1b0d3d] via-[#12082e] to-[#070316] rounded-b-2xl border-t border-purple-400/50 shadow-[0_25px_50px_rgba(0,0,0,0.9),0_0_30px_rgba(168,85,247,0.2)] flex items-center justify-center">
          {/* Trackpad Notch */}
          <div className="w-24 sm:w-32 h-1 rounded-full bg-purple-400/40" />

          {/* Front Edge Bevel */}
          <div className="absolute inset-x-4 bottom-0 h-[2px] bg-purple-300/30 rounded-full" />
        </div>

        {/* Ambient Floor Shadow / Glow */}
        <div className="w-[85%] h-5 bg-purple-600/25 blur-xl rounded-full mt-1 pointer-events-none" />

        {/* =========================================================
            FLOATING GLASS UI ELEMENTS (AROUND LAPTOP)
            ========================================================= */}
        
        {/* Floating Card 1: Small Code Snippet Window (Top-Left) */}
        <motion.div
          animate={{
            y: [-5, 5, -5],
            x: [-2, 2, -2],
          }}
          transition={{
            duration: 4.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-4 -left-2 sm:-left-6 z-30 px-3.5 py-2.5 rounded-xl bg-[#0e0628]/85 backdrop-blur-md border border-purple-500/40 shadow-[0_10px_25px_rgba(0,0,0,0.7),0_0_20px_rgba(168,85,247,0.25)] flex items-center gap-2.5"
          style={{ transform: "translateZ(30px)" }}
        >
          <div className="w-7 h-7 rounded-lg bg-purple-900/40 border border-purple-500/30 flex items-center justify-center text-purple-300 shrink-0">
            <Terminal size={14} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-mono-tag font-bold text-white">
              const dev = "Abinaya"
            </span>
            <span className="text-[8px] font-mono-tag text-purple-300">
              Full-Stack &amp; AI
            </span>
          </div>
        </motion.div>

        {/* Floating Card 2: Python Technology Badge (Top-Right) */}
        <motion.div
          animate={{
            y: [6, -6, 6],
            x: [2, -2, 2],
          }}
          transition={{
            duration: 4.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-2 -right-2 sm:-right-6 z-30 px-3 py-2 rounded-xl bg-[#0e0628]/85 backdrop-blur-md border border-purple-500/40 shadow-[0_10px_25px_rgba(0,0,0,0.7),0_0_20px_rgba(168,85,247,0.25)] flex items-center gap-2"
          style={{ transform: "translateZ(40px)" }}
        >
          <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
          <div className="flex flex-col">
            <span className="text-[10px] font-mono-tag font-bold text-cyan-300">
              Python 3.12
            </span>
            <span className="text-[8px] font-mono-tag text-slate-400">
              FastAPI • OpenCV
            </span>
          </div>
        </motion.div>

        {/* Floating Card 3: Development Status Card (Bottom-Right) */}
        <motion.div
          animate={{
            y: [-4, 4, -4],
          }}
          transition={{
            duration: 3.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-3 -right-1 sm:-right-4 z-30 px-3.5 py-2 rounded-xl bg-[#0b0522]/90 backdrop-blur-md border border-purple-500/40 shadow-[0_10px_25px_rgba(0,0,0,0.7),0_0_20px_rgba(168,85,247,0.25)] flex items-center gap-2"
          style={{ transform: "translateZ(35px)" }}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <div className="flex flex-col">
            <span className="text-[10px] font-mono-tag font-bold text-white">
              System Active
            </span>
            <span className="text-[8px] font-mono-tag text-emerald-300">
              60 FPS • Dr. TTIT KGF
            </span>
          </div>
        </motion.div>

      </motion.div>
    </div>
  );
}
