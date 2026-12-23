"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Wind, Droplets, Mountain } from "lucide-react";

/* ============================================================
   Signature scrollytelling film.
   - Buttery canvas frame-scrub (JPG sequence, not video seeking).
   - Narrative: intro → Air → Water → Soil reveal during the
     descent → all three + connective tagline at the bottom.
   - Pins for 300% of viewport. Mobile / reduced-motion get a
     clean static composition (no pin, no scrub).
   ============================================================ */

const FRAME_COUNT = 120;
const framePath = (i: number) => `/frames/descent/f_${String(i + 1).padStart(4, "0")}.jpg`;

const DOMAINS = [
  { key: "air", Icon: Wind, color: "#38bdf8", title: "Air", line: "Dust, odour, noise & workplace exposure" },
  { key: "water", Icon: Droplets, color: "#0891b2", title: "Water", line: "Marine & freshwater monitoring, compliance & survey" },
  { key: "soil", Icon: Mountain, color: "#a16207", title: "Soil", line: "Contamination, survey & land assessment" },
];

export default function ScrollScrubFilm() {
  const section = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const taglineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sec = section.current;
    const canvas = canvasRef.current;
    if (!sec || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 768px)").matches;
    const isStatic = reduce || mobile;

    // Preload frames — static mode only needs the single hero frame, not all 120.
    const staticFrame = Math.floor(FRAME_COUNT * 0.6);
    const images: HTMLImageElement[] = [];
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      if (!isStatic || i === staticFrame) img.src = framePath(i);
      images.push(img);
    }

    let current = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const draw = (idx: number) => {
      const img = images[idx];
      current = idx;
      if (!img || !img.complete || !img.naturalWidth) return;
      const cw = canvas.width;
      const ch = canvas.height;
      const ir = img.naturalWidth / img.naturalHeight;
      const cr = cw / ch;
      let dw, dh, dx, dy;
      if (cr > ir) {
        dw = cw;
        dh = cw / ir;
        dx = 0;
        dy = (ch - dh) / 2;
      } else {
        dh = ch;
        dw = ch * ir;
        dy = 0;
        dx = (cw - dw) / 2;
      }
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const resize = () => {
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      draw(current);
    };
    resize();
    window.addEventListener("resize", resize);
    images[0].onload = () => draw(0);

    const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];

    const gCtx = gsap.context(() => {
      if (isStatic) {
        // Static composition — full narrative in normal flow, no pin/scrub.
        gsap.set([introRef.current, groupRef.current, taglineRef.current, ...cards], { opacity: 1, y: 0 });
        const onAll = () => draw(staticFrame);
        images[staticFrame].onload = onAll;
        onAll();
        return;
      }

      gsap.registerPlugin(ScrollTrigger);
      gsap.set(groupRef.current, { opacity: 1 });
      gsap.set([...cards, taglineRef.current], { opacity: 0, y: 60 });

      ScrollTrigger.create({
        trigger: sec,
        start: "top top",
        end: "+=300%",
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          draw(Math.min(FRAME_COUNT - 1, Math.round(self.progress * (FRAME_COUNT - 1))));
        },
      });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: sec, start: "top top", end: "+=300%", scrub: 1 },
      });

      // intro present, then leaves
      tl.fromTo(introRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5 }, 0);
      tl.to(introRef.current, { opacity: 0, y: -40, duration: 0.5 }, 1.0);
      // domains reveal sky → ground
      tl.to(cards[0], { opacity: 1, y: 0, duration: 0.5 }, 1.2);
      tl.to(cards[1], { opacity: 1, y: 0, duration: 0.5 }, 1.9);
      tl.to(cards[2], { opacity: 1, y: 0, duration: 0.5 }, 2.6);
      // tagline ties it together
      tl.to(taglineRef.current, { opacity: 1, y: 0, duration: 0.6 }, 3.1);

      ScrollTrigger.refresh();
    });

    return () => {
      window.removeEventListener("resize", resize);
      gCtx.revert();
    };
  }, []);

  return (
    <div style={{ position: "relative" }}>
      <section
        ref={section}
        className="dark-section scrub-section"
        style={{ height: "100vh", position: "relative", overflow: "hidden" }}
      >
        <canvas
          ref={canvasRef}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(8,10,12,0.5) 0%, rgba(8,10,12,0.18) 42%, rgba(8,10,12,0.8) 100%)",
          }}
        />

        {/* Intro */}
        <div
          ref={introRef}
          className="scrub-intro"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 2,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "0 1.5rem",
          }}
        >
          <div className="label" style={{ marginBottom: "1rem" }}>
            From Sky to Source
          </div>
          <h2 style={{ color: "#f9fafb", maxWidth: "820px" }}>
            One site. <span className="gradient-text">Every layer.</span>
          </h2>
        </div>

        {/* Domains + tagline */}
        <div
          ref={groupRef}
          className="scrub-group"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 2,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "0 1.5rem",
            gap: "2.5rem",
          }}
        >
          <div
            className="scrub-cards"
            style={{
              display: "flex",
              gap: "1.25rem",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            {DOMAINS.map((d, i) => (
              <div
                key={d.key}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="glass"
                style={{
                  width: "210px",
                  padding: "1.75rem 1.5rem",
                  borderRadius: "14px",
                  borderTop: `3px solid ${d.color}`,
                  background: "rgba(12,16,22,0.55)",
                  backdropFilter: "blur(14px)",
                  WebkitBackdropFilter: "blur(14px)",
                }}
              >
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "12px",
                    background: `${d.color}22`,
                    color: d.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 1rem",
                  }}
                >
                  <d.Icon size={26} />
                </div>
                <h3 style={{ color: "#f9fafb", fontSize: "1.35rem", marginBottom: "0.4rem" }}>{d.title}</h3>
                <p style={{ color: "#cbd5e1", fontSize: "0.9rem", lineHeight: 1.5 }}>{d.line}</p>
              </div>
            ))}
          </div>

          <div ref={taglineRef} style={{ maxWidth: "640px" }}>
            <p style={{ color: "#e5e7eb", fontSize: "1.2rem", lineHeight: 1.6 }}>
              Air, water and soil assessed as one connected system.
              <br />
              From the air above to the ground beneath.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
