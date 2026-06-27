"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

let registered = false;

export function registerGsap() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  // SplitText is loaded lazily where needed to keep the core bundle lean.
  registered = true;
}

registerGsap();

export { gsap, ScrollTrigger, useGSAP };
