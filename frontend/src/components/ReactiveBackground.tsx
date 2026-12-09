"use client";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

/** Cahaya aurora lembut yang bergeser mengikuti kursor. */
export default function ReactiveBackground() {
  const mx = useMotionValue(50);
  const my = useMotionValue(35);
  const x = useSpring(mx, { stiffness: 40, damping: 20 });
  const y = useSpring(my, { stiffness: 40, damping: 20 });
  const background = useMotionTemplate`radial-gradient(600px circle at ${x}% ${y}%, rgba(0,224,255,0.18), transparent 60%), radial-gradient(800px circle at ${y}% ${x}%, rgba(37,99,235,0.18), transparent 60%)`;

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set((e.clientX / window.innerWidth) * 100);
      my.set((e.clientY / window.innerHeight) * 100);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return <motion.div aria-hidden className="absolute inset-0" style={{ background }} />;
}
