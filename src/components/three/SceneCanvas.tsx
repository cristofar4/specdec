"use client";

import dynamic from "next/dynamic";

const BlueprintScene = dynamic(() => import("./BlueprintScene"), {
  ssr: false,
  loading: () => null,
});

export default function SceneCanvas({ className }: { className?: string }) {
  return <BlueprintScene className={className} />;
}
