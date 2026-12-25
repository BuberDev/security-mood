"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const RotatingEarth = dynamic(() => import("@/components/ui/wireframe-dotted-globe"), {
  ssr: false,
  loading: () => null,
});

/**
 * Decorative globe.
 * Phones show a lightweight static image of the globe (the animated d3 canvas cost
 * several seconds of main-thread time on mobile). Larger screens load the animated
 * globe only after the page is idle, so it doesn't compete with the hero text.
 */
export function DeferredEarth({ className }: { className?: string }) {
  const [mode, setMode] = useState<"pending" | "static" | "animated">("pending");

  useEffect(() => {
    if (window.matchMedia("(max-width: 767px)").matches) {
      const id = window.setTimeout(() => setMode("static"), 0);
      return () => window.clearTimeout(id);
    }
    const start = () => setMode("animated");
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(start, { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(start, 1200);
    return () => window.clearTimeout(id);
  }, []);

  if (mode === "pending") return null;
  if (mode === "static") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src="/globe-static.webp"
        alt=""
        aria-hidden="true"
        width={768}
        height={768}
        decoding="async"
        className={`${className ?? ""} object-contain`}
      />
    );
  }
  return <RotatingEarth width={850} height={850} className={className} />;
}
