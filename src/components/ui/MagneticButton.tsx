"use client";

import { motion } from "motion/react";
import { MouseEvent, ReactNode, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function MagneticButton({
  children,
  href,
  className,
  strength = 0.35,
  target,
}: {
  children: ReactNode;
  href: string;
  className?: string;
  strength?: number;
  target?: "_blank";
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function handleMouseMove(event: MouseEvent<HTMLAnchorElement>) {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return;
    const x = (event.clientX - bounds.left - bounds.width / 2) * strength;
    const y = (event.clientY - bounds.top - bounds.height / 2) * strength;
    setOffset({ x, y });
  }

  function handleMouseLeave() {
    setOffset({ x: 0, y: 0 });
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 150, damping: 12, mass: 0.4 }}
      whileTap={{ scale: 0.96 }}
      className={cn("inline-flex items-center gap-2", className)}
    >
      {children}
    </motion.a>
  );
}
