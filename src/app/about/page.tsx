"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { CheckCircle2, Shield, Users, Clock, ArrowRight, Wind, Droplets, Mountain } from "lucide-react";
import Link from "next/link";
import CountUp from "@/components/CountUp";

function Reveal({
  children,
  delay = 0,
  y = 40,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

const STATS: { end?: number; suffix?: string; text?: string; label: string }[] = [
  { end: 20, suffix: "+", label: "Years Experience" },
  { end: 1000, suffix: "+", label: "Projects Delivered" },
  { end: 3, label: "Service Areas" },
  { text: "Fast", label: "Field Response" },
];

const VALUES = [
  { icon: Users, title: "Employee-owned", desc: "We're personally invested in every project." },
  { icon: Clock, title: "Here when it matters", desc: "Routine work during business hours, and urgent field response when something can't wait." },
  { icon: Shield, title: "Compliance-focused", desc: "Defensible data that stands up to EPA Victoria and other regulators." },
  { icon: CheckCircle2, title: "Local knowledge", desc: "We know Victoria's regulations, catchments and conditions, and we've worked interstate and in New Zealand too." },
];

const TEAM = [
  {
    name: "Kahn Vincent",
    role: "Managing Director and Principal Environmental Consultant",
    bio: "Kahn has led CTS for over 20 years and has more than 25 years' experience in water, wastewater, groundwater, contaminated land and environmental compliance, and is hands-on in the field. Qualifications include a Bachelor of Science (Aquatic Science), a Bachelor of Applied Science (Environmental Management), a Diploma of Work Health and Safety, a Remote Pilot Licence and an AMSA Coxswain Grade 1 certificate. Kahn is an approved Legionella Risk Management Plan auditor with the Department of Health (Victoria).",
  },
  {
    name: "Dr Tim Tutt",
    role: "Consultant",
    bio: "Tim is an environmental engineer with a PhD in environmental remediation and 10 years of part-time lecturing in the sciences at Deakin University, including water quality and ecological health. Tim is known for finding realistic, practical solutions and consults to CTS Environmental as needed.",
  },
];

const DOMAINS = [
  { title: "Air & Environment", img: "/images/air.webp", color: "#7dd3fc", icon: Wind, tab: "air", line: "Air quality, odour, dust, silica, noise and occupational hygiene." },
  { title: "Water", img: "/images/water.webp", color: "#0891b2", icon: Droplets, line: "Water, wastewater, groundwater, hydrometry and hydrographic survey.", tab: "water" },
  { title: "Soil & Land", img: "/images/soil.webp", color: "#a16207", icon: Mountain, line: "Contaminated land, soil investigation, waste, landfill and recovery.", tab: "soil" },
];

function AboutHero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section
      ref={ref}
      className="dark-section"
      style={{ position: "relative", overflow: "hidden", padding: "10rem 0 7rem", minHeight: "70vh", display: "flex", alignItems: "center" }}
    >
      <motion.div style={{ y, position: "absolute", inset: "-10% 0", zIndex: 0 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/water.webp" alt="" aria-hidden="true" style={{ width: "100%", height: "120%", objectFit: "cover", opacity: 0.35 }} />
      </motion.div>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(8,10,12,0.7) 0%, rgba(8,10,12,0.92) 100%)", zIndex: 1 }} />

      <div className="section-container" style={{ position: "relative", zIndex: 2, textAlign: "center" }}>
        <Reveal>
          <div className="label" style={{ marginBottom: "1rem" }}>Who We Are</div>
          <h1 style={{ color: "#f9fafb", marginBottom: "1.5rem" }}>
            Meet the team<br />
            <span className="gradient-text">behind CTS.</span>
          </h1>
          <p style={{ color: "#cbd5e1", fontSize: "1.2rem", maxWidth: "680px", margin: "0 auto", lineHeight: 1.7 }}>
            We&apos;re a small, employee-owned consultancy in Geelong. Since 2004 we&apos;ve been out in the
            field helping clients across Victoria (and on projects interstate and in New Zealand)
            understand their sites and meet their obligations.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <div style={{ paddingTop: "0", minHeight: "100vh" }}>
      <AboutHero />

      {/* Stats band */}
      <section style={{ background: "#0d1117", borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "3.5rem 0" }}>
        <div className="section-container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "2rem", textAlign: "center" }}>
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} y={20}>
                <div style={{ fontSize: "2.75rem", fontWeight: 700, fontFamily: "var(--font-heading)", color: "#4ade80", lineHeight: 1, marginBottom: "0.5rem" }}>
                  {s.end === undefined ? s.text : <CountUp end={s.end} suffix={s.suffix} />}
                </div>
                <div style={{ fontSize: "0.8rem", color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 500 }}>
                  {s.label}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* LIGHT "breath" section — Who we are */}
      <section style={{ background: "#f6f8f7", color: "#1f2937", padding: "7rem 0" }}>
        <div className="section-container">
          <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: "4rem", alignItems: "center" }} className="md-grid-1">
            <Reveal>
              <div style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#16a34a", marginBottom: "1rem" }}>
                Our Approach
              </div>
              <h2 style={{ color: "#0f172a", marginBottom: "1.5rem" }}>
                Practical site engagement. Clear technical advice.
              </h2>
              <div style={{ color: "#475569", lineHeight: 1.8, display: "flex", flexDirection: "column", gap: "1rem", fontSize: "1.02rem" }}>
                <p>
                  We combine hands-on fieldwork with sound technical interpretation and
                  straightforward reporting, so you know what we found, what it means and what to
                  do next.
                </p>
                <p>
                  Over 20 years and 1,000+ projects have taught us that the best results start with
                  listening. Our work involves industrial, commercial, infrastructure, waste, marine
                  and fresh water, land development and resource recovery sites.
                </p>
              </div>
              <Link href="/services" className="btn-primary" style={{ marginTop: "2rem" }}>
                Explore Our Services <ArrowRight size={16} />
              </Link>
            </Reveal>

            <Reveal delay={0.15}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                {["/images/water.webp", "/images/air.webp", "/images/soil.webp", "/images/drone.webp"].map((src, i) => (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    key={src}
                    src={src}
                    alt=""
                    aria-hidden="true"
                    style={{
                      width: "100%",
                      height: "150px",
                      objectFit: "cover",
                      borderRadius: "12px",
                      marginTop: i % 2 === 1 ? "1.5rem" : 0,
                      boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
                    }}
                  />
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values — dark */}
      <section className="dark-section" style={{ background: "var(--dark-bg)", padding: "7rem 0" }}>
        <div className="section-container">
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
              <div className="label" style={{ marginBottom: "0.75rem" }}>Why CTS</div>
              <h2 style={{ color: "#f9fafb" }}>What sets us apart</h2>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem" }}>
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1} y={30}>
                <div className="glass" style={{ padding: "2rem", height: "100%", borderRadius: "14px", borderTop: "2px solid var(--color-secondary)" }}>
                  <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: "rgba(34,197,94,0.12)", color: "#4ade80", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.25rem" }}>
                    <v.icon size={24} />
                  </div>
                  <h3 style={{ color: "#f9fafb", fontSize: "1.15rem", marginBottom: "0.6rem" }}>{v.title}</h3>
                  <p style={{ color: "#9ca3af", fontSize: "0.92rem", lineHeight: 1.6 }}>{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="dark-section" style={{ background: "var(--dark-bg)", padding: "0 0 7rem" }}>
        <div className="section-container">
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
              <div className="label" style={{ marginBottom: "0.75rem" }}>Our People</div>
              <h2 style={{ color: "#f9fafb" }}>Meet the team</h2>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: "1.5rem" }}>
            {TEAM.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.1} y={30}>
                <div className="glass" style={{ padding: "2rem", height: "100%", borderRadius: "14px" }}>
                  <h3 style={{ color: "#f9fafb", fontSize: "1.25rem", marginBottom: "0.25rem" }}>{m.name}</h3>
                  <p style={{ color: "#4ade80", fontSize: "0.85rem", marginBottom: "1rem" }}>{m.role}</p>
                  <p style={{ color: "#9ca3af", fontSize: "0.95rem", lineHeight: 1.7 }}>{m.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Domains — dark with imagery */}
      <section className="dark-section" style={{ background: "#0a0c0f", padding: "0 0 7rem" }}>
        <div className="section-container">
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
              <div className="label" style={{ marginBottom: "0.75rem" }}>What We Cover</div>
              <h2 style={{ color: "#f9fafb" }}>Multiple services, one team</h2>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: "1.5rem" }}>
            {DOMAINS.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.1} y={30}>
                <Link href={`/services`} style={{ display: "block", textDecoration: "none" }}>
                  <div style={{ position: "relative", borderRadius: "16px", overflow: "hidden", height: "320px", border: "1px solid rgba(255,255,255,0.08)" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={d.img} alt={d.title} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
                    <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, rgba(8,10,12,0.1) 0%, rgba(8,10,12,0.92) 100%)` }} />
                    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "1.75rem" }}>
                      <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: `${d.color}26`, color: d.color, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "0.9rem" }}>
                        <d.icon size={22} />
                      </div>
                      <h3 style={{ color: "#fff", fontSize: "1.3rem", marginBottom: "0.5rem" }}>{d.title}</h3>
                      <p style={{ color: "#cbd5e1", fontSize: "0.9rem", lineHeight: 1.55 }}>{d.line}</p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="dark-section"
        style={{
          position: "relative",
          padding: "6rem 0",
          textAlign: "center",
          background:
            "radial-gradient(120% 120% at 50% 0%, rgba(34,197,94,0.14) 0%, rgba(10,12,15,0) 55%), #0a0c0f",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div className="section-container">
          <Reveal>
            <div className="label" style={{ marginBottom: "0.75rem" }}>Work With Us</div>
            <h2 style={{ color: "#f9fafb", marginBottom: "1.25rem" }}>
              Discuss your <span className="gradient-text">next project</span>
            </h2>
            <p style={{ color: "#9ca3af", maxWidth: "600px", margin: "0 auto 2rem", fontSize: "1.05rem" }}>
              Talk to our team about environmental compliance, monitoring, investigation or
              urgent field response.
            </p>
            <Link href="/contact" className="btn-primary">
              Contact Our Team <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>

      <style jsx>{`
        @media (max-width: 820px) {
          .md-grid-1 { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
