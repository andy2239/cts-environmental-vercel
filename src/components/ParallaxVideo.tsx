"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLiteMedia, posterFor } from "@/components/useLiteMedia";

/* ============================================================
   Subtle parallax background video. Oversized 120% so a gentle
   vertical drift never exposes edges. Transform-only (GPU) —
   no layout thrash. zIndex 0 so overlays/content sit above.
   ============================================================ */

export default function ParallaxVideo({
  src,
  fallbackSrc,
  strength = 8,
}: {
  src: string;
  fallbackSrc?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);
  const lite = useLiteMedia();

  return (
    <div ref={ref} style={{ position: "absolute", inset: 0, overflow: "hidden", zIndex: 0 }}>
      <motion.video
        key={lite ? "still" : "video"}
        poster={posterFor(src)}
        autoPlay
        muted
        loop
        playsInline
        style={{
          y,
          position: "absolute",
          left: 0,
          top: "-12%",
          width: "100%",
          height: "124%",
          objectFit: "cover",
          willChange: "transform",
        }}
      >
        {!lite && <source src={src} type="video/mp4" />}
        {!lite && fallbackSrc && <source src={fallbackSrc} type="video/mp4" />}
      </motion.video>
    </div>
  );
}
