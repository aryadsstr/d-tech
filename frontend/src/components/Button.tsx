"use client";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useRef } from "react";

type Props = {
  children: React.ReactNode;
  href?: string;
  variant?: "solid" | "outline";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  external?: boolean;
};

const MotionLink = motion(Link);

/** Tombol "magnetik": sedikit tertarik ke arah kursor saat di-hover (bukan mengikuti kursor di seluruh layar). */
export default function Button({
  children,
  href,
  variant = "outline",
  className = "",
  type = "button",
  disabled,
  external,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });

  const onMove = (e: React.MouseEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  const base =
    "relative inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 font-semibold transition-colors duration-200 disabled:opacity-60 disabled:pointer-events-none";
  const styles =
    variant === "solid"
      ? "bg-primary text-dark hover:bg-white shadow-[0_0_30px_-5px_#00E0FF]"
      : "border border-primary text-primary hover:bg-primary hover:text-dark";
  const common = {
    style: { x, y },
    onMouseMove: onMove,
    onMouseLeave: onLeave,
    className: `${base} ${styles} ${className}`,
  };

  if (href) {
    if (external) {
      return (
        <motion.a ref={ref as React.Ref<HTMLAnchorElement>} href={href} target="_blank" rel="noopener noreferrer" {...common}>
          {children}
        </motion.a>
      );
    }
    return (
      <MotionLink ref={ref as React.Ref<HTMLAnchorElement>} href={href} {...common}>
        {children}
      </MotionLink>
    );
  }

  return (
    <motion.button ref={ref as React.Ref<HTMLButtonElement>} type={type} disabled={disabled} {...common}>
      {children}
    </motion.button>
  );
}
