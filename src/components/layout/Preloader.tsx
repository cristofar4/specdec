"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LogoMark } from "@/components/ui/Logo";

export default function Preloader() {
  const [done, setDone] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem("speckdec-loaded")) {
      setDone(true);
      return;
    }
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(100, ((now - start) / 1400) * 100);
      setCount(Math.floor(p));
      if (p < 100) raf = requestAnimationFrame(tick);
      else {
        sessionStorage.setItem("speckdec-loaded", "1");
        setTimeout(() => setDone(true), 350);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-charcoal grain"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <LogoMark className="size-16" />
          </motion.div>
          <div className="mt-10 h-px w-56 overflow-hidden bg-concrete/15">
            <motion.div
              className="h-full bg-ember"
              initial={{ width: 0 }}
              animate={{ width: `${count}%` }}
              transition={{ ease: "linear" }}
            />
          </div>
          <div className="mt-5 flex w-56 items-center justify-between font-mono text-xs uppercase tracking-[0.3em] text-concrete-3">
            <span>Speckdec</span>
            <span>{count}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
