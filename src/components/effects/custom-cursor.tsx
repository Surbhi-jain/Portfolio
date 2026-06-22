"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useMediaQuery } from "@/hooks/use-scroll-spy";

export function CustomCursor() {
  const isTouch = useMediaQuery("(pointer: coarse)");
  const prefersReduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isTouch || prefersReduced) return;

    const move = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest("a, button, [role='button'], input, textarea, select")
      ) {
        setHovering(true);
      }
    };

    const handleOut = () => setHovering(false);

    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseover", handleOver, { passive: true });
    document.addEventListener("mouseout", handleOut, { passive: true });

    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseout", handleOut);
    };
  }, [isTouch, prefersReduced, visible]);

  if (isTouch || prefersReduced) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed z-[9998] mix-blend-difference"
        animate={{
          x: position.x - (hovering ? 20 : 8),
          y: position.y - (hovering ? 20 : 8),
          width: hovering ? 40 : 16,
          height: hovering ? 40 : 16,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
      >
        <div className="h-full w-full rounded-full border border-white/80 bg-white/10" />
      </motion.div>
      <motion.div
        className="pointer-events-none fixed z-[9997]"
        animate={{
          x: position.x - 150,
          y: position.y - 150,
          opacity: visible ? 0.15 : 0,
        }}
        transition={{ type: "spring", stiffness: 150, damping: 20, mass: 0.8 }}
      >
        <div className="h-[300px] w-[300px] rounded-full bg-primary blur-[100px]" />
      </motion.div>
    </>
  );
}
