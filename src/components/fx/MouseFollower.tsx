"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "motion/react";

/**
 * Custom cursor: a steel ring that trails the pointer and grows over
 * interactive elements. Disabled on touch / coarse pointers.
 */
export default function MouseFollower() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [hidden, setHidden] = useState(true);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 380, damping: 30, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 380, damping: 30, mass: 0.3 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHidden(false);
      const t = e.target as HTMLElement;
      setHovering(!!t.closest("a, button, [data-cursor='hover']"));
    };
    const leave = () => setHidden(true);

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference"
          style={{ x: sx, y: sy }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="-translate-x-1/2 -translate-y-1/2 rounded-full border border-white/80"
            animate={{
              width: hovering ? 56 : 22,
              height: hovering ? 56 : 22,
              backgroundColor: hovering ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0)",
            }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
