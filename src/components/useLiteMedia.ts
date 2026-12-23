"use client";

import { useEffect, useState } from "react";

/* Decides whether background videos should play.
   Phones (under 768px wide), visitors who ask for reduced motion and
   visitors on data saver get a still image instead, so the page loads
   faster and doesn't use their mobile data.
   Starts as `true` (still image) so the server HTML never makes a phone
   download video before the page has loaded; desktops switch to video
   right after load. */
export function useLiteMedia(): boolean {
  const [lite, setLite] = useState(true);

  useEffect(() => {
    const small = window.matchMedia("(max-width: 767px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const update = () => setLite(small.matches || reduced.matches || Boolean(conn?.saveData));
    update();
    small.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      small.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  return lite;
}

/* Still image for a background video: /videos/Name.mp4 -> /images/posters/Name.webp */
export function posterFor(videoSrc: string): string {
  return videoSrc.replace("/videos/", "/images/posters/").replace(/\.mp4$/, ".webp");
}
