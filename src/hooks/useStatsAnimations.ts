import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { StatItem } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

interface UseStatsAnimationsParams {
  sectionRef: RefObject<HTMLElement | null>;
  stripRef: RefObject<HTMLDivElement | null>;
  sweepRef: RefObject<HTMLDivElement | null>;
  cursorGlowRef: RefObject<HTMLDivElement | null>;
  colRefs: RefObject<(HTMLDivElement | null)[]>;
  numberRefs: RefObject<(HTMLSpanElement | null)[]>;
  glitchRefs: RefObject<(HTMLSpanElement | null)[]>;
  dividerRefs: RefObject<(HTMLDivElement | null)[]>;
  items: StatItem[];
}

/**
 * Encapsulates GSAP ScrollTrigger entrance, 2s power3.out count-up,
 * RGB-split glitch flicker, divider draw, idle sweep, scroll-out,
 * and cursor-glow tracking for the Statistics strip.
 */
export function useStatsAnimations({
  sectionRef,
  stripRef,
  sweepRef,
  cursorGlowRef,
  colRefs,
  numberRefs,
  glitchRefs,
  dividerRefs,
  items,
}: UseStatsAnimationsParams) {
  useEffect(() => {
    const section = sectionRef.current;
    const strip = stripRef.current;
    if (!section || !strip) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      items.forEach((stat, index) => {
        const el = numberRefs.current[index];
        if (el) {
          el.textContent =
            stat.decimals > 0
              ? stat.value.toFixed(stat.decimals)
              : stat.value.toString();
        }
      });
      return;
    }

    const ctx = gsap.context(() => {
      // 1. Strip entrance
      gsap.fromTo(
        strip,
        { y: 42, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            once: true,
          },
        }
      );

      // 2. Column stagger (0.15s)
      const cols = colRefs.current.filter(Boolean);
      gsap.fromTo(
        cols,
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            once: true,
          },
        }
      );

      // 3. Divider downward draw
      const dividers = dividerRefs.current.filter(Boolean);
      gsap.fromTo(
        dividers,
        { scaleY: 0, opacity: 0 },
        {
          scaleY: 1,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            once: true,
          },
        }
      );

      // 4. Count-up (2s, power3.out) + brief RGB-split/slice glitch
      items.forEach((stat, index) => {
        const numEl = numberRefs.current[index];
        const glitchEl = glitchRefs.current[index];
        if (!numEl) return;

        const counter = { val: 0 };
        gsap.to(counter, {
          val: stat.value,
          duration: 2.0,
          delay: index * 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            once: true,
          },
          onStart: () => {
            if (!glitchEl) return;
            gsap
              .timeline()
              .set(glitchEl, { opacity: 0.85, x: -3, y: -1 })
              .to(glitchEl, { x: 4, y: 1, duration: 0.06 })
              .to(glitchEl, { x: -3, y: 0, duration: 0.06 })
              .to(glitchEl, { x: 2, y: -1, duration: 0.05 })
              .to(glitchEl, { opacity: 0, x: 0, y: 0, duration: 0.08 });
          },
          onUpdate: () => {
            const formatted =
              stat.decimals > 0
                ? counter.val.toFixed(stat.decimals)
                : Math.round(counter.val).toString();
            numEl.textContent = formatted;
            if (glitchEl) glitchEl.textContent = formatted;
          },
          onComplete: () => {
            const finalText =
              stat.decimals > 0
                ? stat.value.toFixed(stat.decimals)
                : stat.value.toString();
            numEl.textContent = finalText;
            if (glitchEl) {
              glitchEl.textContent = finalText;
              gsap.set(glitchEl, { opacity: 0 });
            }
          },
        });
      });

      // 5. Idle slow light sweep across the glass strip
      if (sweepRef.current) {
        gsap.fromTo(
          sweepRef.current,
          { xPercent: -120, opacity: 0 },
          {
            xPercent: 220,
            opacity: 0.65,
            duration: 2.6,
            ease: "power1.inOut",
            repeat: -1,
            repeatDelay: 4.0,
          }
        );
      }

      // 6. Scroll-out transition only as the strip leaves the top of the viewport
      gsap.fromTo(
        strip,
        { scale: 1, opacity: 1 },
        {
          scale: 0.96,
          opacity: 0.25,
          ease: "none",
          immediateRender: false,
          scrollTrigger: {
            trigger: section,
            start: "top 15%",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [sectionRef, stripRef, sweepRef, colRefs, numberRefs, glitchRefs, dividerRefs, items]);

  const onStripMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cursorGlowRef.current || !stripRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = stripRef.current.getBoundingClientRect();
    gsap.to(cursorGlowRef.current, {
      x: e.clientX - rect.left - 140,
      y: e.clientY - rect.top - 140,
      opacity: 1,
      duration: 0.35,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const onStripMouseLeave = () => {
    if (!cursorGlowRef.current) return;
    gsap.to(cursorGlowRef.current, {
      opacity: 0,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  return { onStripMouseMove, onStripMouseLeave };
}
