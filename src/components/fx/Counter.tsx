"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type CounterProps = {
  to: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  className?: string;
  duration?: number;
  /** animate on mount instead of waiting for scroll into view */
  immediate?: boolean;
  delay?: number;
};

export default function Counter({
  to,
  suffix = "",
  prefix = "",
  decimals = 0,
  className,
  duration = 2,
  immediate = false,
  delay = 0,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const obj = { v: 0 };
      const format = (n: number) =>
        `${prefix}${n.toLocaleString("en-NG", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })}${suffix}`;

      el.textContent = format(0);

      gsap.to(obj, {
        v: to,
        duration,
        delay,
        ease: "power2.out",
        ...(immediate ? {} : { scrollTrigger: { trigger: el, start: "top 92%", once: true } }),
        onUpdate: () => {
          el.textContent = format(obj.v);
        },
      });
    },
    { scope: ref, dependencies: [to] },
  );

  return <span ref={ref} className={className} />;
}
