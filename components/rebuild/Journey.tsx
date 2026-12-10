"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { REBUILD } from "@/lib/content";
import Reveal from "@/components/Reveal";

export default function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  const lastRef = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  // The timeline must stop at the centre of the step-5 circle, not run down past its text.
  // To do that we measure how tall the last step is and pull the line's bottom edge up by that much.
  const [lastHeight, setLastHeight] = useState<number | null>(null);
  useEffect(() => {
    const el = lastRef.current;
    if (!el) return;
    const update = () => setLastHeight(el.offsetHeight);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const measured = lastHeight !== null;
  const trackPosition =
    "absolute left-[19px] top-5 w-0.5 rounded sm:left-[27px] sm:top-7 " +
    "bottom-[calc(var(--last-step-height)-1.25rem)] sm:bottom-[calc(var(--last-step-height)-1.75rem)] " +
    (measured ? "opacity-100" : "opacity-0");

  const steps = REBUILD.journey.steps;

  return (
    <ol
      ref={ref}
      className="relative mt-12 space-y-10 pl-14 sm:pl-20"
      style={{ "--last-step-height": `${lastHeight ?? 0}px` } as CSSProperties}
    >
      <span aria-hidden="true" className={`${trackPosition} bg-white/20`} />
      <motion.span
        aria-hidden="true"
        className={`${trackPosition} origin-top bg-brand-copper`}
        style={reduce ? undefined : { scaleY }}
      />
      {steps.map((step, i) => (
        <li key={step.title} ref={i === steps.length - 1 ? lastRef : undefined} className="group relative flow-root">
          {/* Number circle: turns copper when the step is hovered */}
          <span className="absolute -left-14 top-0 grid h-10 w-10 place-items-center rounded-full border-2 border-brand-copper bg-brand-blue-ink text-sm font-bold transition-colors duration-200 group-hover:bg-brand-copper sm:-left-20 sm:h-14 sm:w-14 sm:text-lg">
            {i + 1}
          </span>
          {/* Text block: subtle highlight behind it on hover (negative margins cancel the padding so nothing shifts) */}
          <Reveal
            delay={0.05}
            className="-mx-3 -my-3 w-fit max-w-full rounded-xl px-3 py-3 transition-colors duration-200 group-hover:bg-white/[0.07]"
          >
            <h3 className="text-xl font-semibold sm:text-2xl">{step.title}</h3>
            <p className="mt-2 max-w-2xl text-white/85">{step.text}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}