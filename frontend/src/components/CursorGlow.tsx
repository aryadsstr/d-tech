"use client";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/** Cahaya neon yang mengikuti kursor — hanya di perangkat dengan mouse & tanpa reduced-motion. Kursor asli tetap terlihat. */
export default function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const x = useSpring(useMotionValue(-100), { stiffness: 300, damping: 30 });
  const y = useSpring(useMotionValue(-100), { stiffness: 300, damping: 30 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    setEnabled(mq.matches);
    const onChange = () => setEnabled(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      // delegasi: berlaku juga untuk elemen yang muncul belakangan
      const t = e.target as Element | null;
      setHovering(!!t?.closest?.("a, button, input, textarea, [data-hover]"));
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[60] -translate-x-1/2 -translate-y-1/2"
      style={{ x, y }}
    >
      <div
        className={`rounded-full transition-all duration-200 ${
          hovering ? "h-10 w-10 bg-primary/20 blur-md" : "h-3 w-3 bg-primary/80 blur-[1px]"
        } shadow-[0_0_15px_#00E0FFaa]`}
      />
    </motion.div>
  );
}
