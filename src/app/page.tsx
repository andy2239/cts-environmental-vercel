"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { categoryColors } from "@/data/categories";
import { servicesData } from "@/data/services";
import ScrollScrubFilm from "@/components/ScrollScrubFilm";
import ParallaxVideo from "@/components/ParallaxVideo";
import CountUp from "@/components/CountUp";
import { PHONE, PHONE_HREF } from "@/data/contact";
import { useLiteMedia, posterFor } from "@/components/useLiteMedia";
import {
  Droplets,
  Wind,
  Mountain,
  ArrowRight,
  Phone,
  Waves,
  Plane,
  Layers,
  HardHat,
  Thermometer,
  Recycle,
  Gauge,
} from "lucide-react";

/* ────────── CATEGORY SYSTEM ────────── */

type CategoryKey = "water" | "air" | "soil";

const categoryMeta: Record<CategoryKey, { color: string; icon: React.ReactNode; label: string }> = {
  water: { color: categoryColors.water, icon: <Droplets size={18} />, label: "Water" },
  air: { color: categoryColors.air, icon: <Wind size={18} />, label: "Air & Environment" },
  soil: { color: categoryColors.soil, icon: <Mountain size={18} />, label: "Soil & Land" },
};

/* ────────── DATA ────────── */

const serviceIcons: Record<string, React.ReactNode> = {
  "water-wastewater": <Droplets size={22} />,
  groundwater: <Layers size={22} />,
  hydrometry: <Gauge size={22} />,
  bathymetric: <Waves size={22} />,
  "air-quality": <Wind size={22} />,
  "occupational-hygiene": <HardHat size={22} />,
  "drone-mapping": <Plane size={22} />,
  cooling: <Thermometer size={22} />,
  "contaminated-land": <Mountain size={22} />,
  "waste-landfill": <Recycle size={22} />,
};

const services: { icon: React.ReactNode; title: string; desc: string; href: string; category: CategoryKey; features: string[] }[] =
  servicesData.map((s) => ({
    icon: serviceIcons[s.id] ?? <Droplets size={22} />,
    title: s.title,
    desc: s.shortDesc,
    href: `/services/${s.id}`,
    category: s.category as CategoryKey,
    features: s.capabilities.slice(0, 3),
  }));

const hexToRgba = (hex: string, alpha: number) => {
  const clean = hex.replace("#", "");
  const normalized = clean.length === 3
    ? clean.split("").map((char) => char + char).join("")
    : clean;
  const value = parseInt(normalized, 16);
  const red = (value >> 16) & 255;
  const green = (value >> 8) & 255;
  const blue = value & 255;
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
};

/* ────────── ANIMATED SECTION WRAPPER ────────── */

function AnimatedSection({
  children,
  className,
  style,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

/* ────────── HERO SECTION (DARK) ────────── */

function HeroSection({ onCategoryClick }: { onCategoryClick: (cat: CategoryKey) => void }) {
  const lite = useLiteMedia();
  return (
    <section className="dark-section"
      style={{
        position: "relative",
        height: "100svh",
        minHeight: "640px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Video Background */}
      <video
        key={lite ? "still" : "video"}
        poster={posterFor("/videos/Australian_Bushland_River_Drone.mp4")}
        autoPlay
        muted
        loop
        playsInline
        className="video-bg"
      >
        {!lite && <source src="/videos/Australian_Bushland_River_Drone.mp4" type="video/mp4" />}
      </video>

      {/* Overlay */}
      <div className="video-overlay" style={{ background: "var(--gradient-hero)" }} />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 2, textAlign: "center", maxWidth: "1000px", padding: "0 1.5rem" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          style={{ marginBottom: "1.5rem" }}
        >
          Protecting Victoria&apos;s{" "}
          <br />
          <span className="hero-keywords">
            <span
              className="hero-keyword hero-keyword--air"
              role="button"
              tabIndex={0}
              onClick={() => onCategoryClick("air")}
              onKeyDown={(e) => e.key === "Enter" && onCategoryClick("air")}
            >
              Air
            </span>
            <span className="hero-separator">,&nbsp;</span>
            <span
              className="hero-keyword hero-keyword--water"
              role="button"
              tabIndex={0}
              onClick={() => onCategoryClick("water")}
              onKeyDown={(e) => e.key === "Enter" && onCategoryClick("water")}
            >
              Water
            </span>
            <span className="hero-separator">&nbsp;&amp;&nbsp;</span>
            <span
              className="hero-keyword hero-keyword--soil"
              role="button"
              tabIndex={0}
              onClick={() => onCategoryClick("soil")}
              onKeyDown={(e) => e.key === "Enter" && onCategoryClick("soil")}
            >
              Soil
            </span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{
            fontSize: "1.25rem",
            marginBottom: "2.5rem",
          }}
        >
          Air, water and soil monitoring, investigation and compliance advice from a Geelong-based, employee-owned team. Operating since 2004, with more than 1,000 projects behind us.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}
        >
          <Link href="/services" className="btn-primary">
            See how we can help <ArrowRight size={18} />
          </Link>
          <a href={PHONE_HREF} className="btn-outline">
            <Phone size={18} /> Call {PHONE}
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* ────────── ABOUT STRIP (DARK VIDEO) ────────── */

const ABOUT_VIDEOS = [
  "/videos/Australian_Bushland_River_Drone.mp4",
  "/videos/Australian_Creek_Flowing_Calmly.mp4",
  "/videos/Cinematic_Australian_Sky_Timelapse.mp4",
  "/videos/Rippling_Water_Surface_Loop.mp4",
  "/videos/STYLE_Cinematic_environmental.mp4",
  "/videos/Victorian_Farmland_Drone_Footage.mp4"
];

function AboutStrip() {
  const lite = useLiteMedia();
  const [currentVideoContent, setCurrentVideoContent] = useState(ABOUT_VIDEOS[4]); // Start with the cinematic one

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentVideoContent((prev) => {
        let nextVideo = prev;
        // Ensure we pick a DIFFERENT random video each time
        while (nextVideo === prev) {
          const randomIndex = Math.floor(Math.random() * ABOUT_VIDEOS.length);
          nextVideo = ABOUT_VIDEOS[randomIndex];
        }
        return nextVideo;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="dark-section"
      style={{
        position: "relative",
        padding: "6rem 0",
        overflow: "hidden",
      }}
    >
      {/* Video Background (parallax) */}
      <ParallaxVideo src="/videos/Victorian_Farmland_Drone_Footage.mp4" />
      {/* Dark overlay so text is readable */}
      <div
        className="video-overlay"
        style={{
          background:
            "linear-gradient(135deg, rgba(0,0,0,0.75) 0%, rgba(10,10,10,0.68) 100%)",
        }}
      />

      <div className="section-container" style={{ position: "relative", zIndex: 2 }}>
        <AnimatedSection>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "4rem",
              alignItems: "center",
            }}
            className="about-grid"
          >
            <div>
              <div className="label" style={{ marginBottom: "0.75rem" }}>
                Who We Are
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo-full-white.webp"
                alt="CTS Environmental — Air Water Soil"
                style={{ width: "100%", maxWidth: "440px", height: "auto", display: "block", marginBottom: "1.75rem" }}
              />
              <p style={{ marginBottom: "1.5rem", color: "#d1d5db", lineHeight: 1.6 }}>
                CTS Environmental is a Geelong-based, employee-owned consultancy that has been helping
                businesses, councils and industry since 2004. Most of our work is across Victoria,
                and we have also undertaken projects interstate and in New Zealand.
              </p>
              <p style={{ marginBottom: "1.5rem", color: "#d1d5db", lineHeight: 1.6 }}>
                Led by Managing Director &amp; Principal Environmental Scientist Kahn Vincent, our team has
                completed more than 1,000 projects across air, water, soil and workplace health and safety.
                Because we&apos;re owned by the people doing the work, every project gets personal attention.
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "3rem",
                  marginTop: "2.5rem",
                  marginBottom: "2.5rem",
                  borderTop: "1px solid rgba(255,255,255,0.1)",
                  paddingTop: "2rem"
                }}
              >
                <div>
                  <div style={{ fontSize: "2.5rem", fontWeight: 700, color: "#4ade80", lineHeight: 1, fontFamily: "var(--font-heading)", marginBottom: "0.4rem" }}><CountUp end={20} suffix="+" /></div>
                  <div style={{ fontSize: "0.85rem", color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 500 }}>Years Experience</div>
                </div>
                <div>
                  <div style={{ fontSize: "2.5rem", fontWeight: 700, color: "#0891b2", lineHeight: 1, fontFamily: "var(--font-heading)", marginBottom: "0.4rem" }}><CountUp end={1000} suffix="+" /></div>
                  <div style={{ fontSize: "0.85rem", color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 500 }}>Projects Completed</div>
                </div>
              </div>

              <Link href="/about" className="btn-primary">
                Learn More About Us <ArrowRight size={16} />
              </Link>
            </div>

            {/* Video panel */}
            <div
              style={{
                position: "relative",
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                aspectRatio: "16/10",
                border: "1px solid rgba(34,197,94,0.25)",
                boxShadow: "0 0 40px rgba(34,197,94,0.1)",
              }}
            >
              <video
                key={`${currentVideoContent}-${lite ? "still" : "video"}`} // Add key to force reload on src change
                poster={posterFor(currentVideoContent)}
                autoPlay
                muted
                loop
                playsInline
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              >
                {!lite && <source src={currentVideoContent} type="video/mp4" />}
              </video>
              <div
                style={{
                  position: "absolute",
                  bottom: "1rem",
                  left: "1rem",
                  right: "1rem",
                  padding: "0.875rem 1rem",
                  background: "rgba(10,20,12,0.85)",
                  backdropFilter: "blur(8px)",
                  borderRadius: "var(--radius-sm)",
                  border: "1px solid rgba(34,197,94,0.2)",
                }}
              >
                <p style={{ fontSize: "0.875rem", color: "#e5e7eb" }}>
                  <strong style={{ color: "#4ade80" }}>Geelong based, working across Victoria</strong> — with
                  projects interstate and in New Zealand
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function ServicesSection({
  sectionRef,
  activeCategory,
  setActiveCategory,
}: {
  sectionRef: React.RefObject<HTMLElement | null>;
  activeCategory: CategoryKey | null;
  setActiveCategory: (cat: CategoryKey | null) => void;
}) {
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);

  // Reset active service index when active category changes
  useEffect(() => {
    setActiveServiceIndex(0);
  }, [activeCategory]);

  const categoryOrder: CategoryKey[] = ["water", "air", "soil"];
  const filtered = activeCategory
    ? services.filter((s) => s.category === activeCategory)
    : services;

  const activeService = filtered[activeServiceIndex] || filtered[0] || services[0];
  const cat = categoryMeta[activeService.category];

  return (
    <section
      ref={sectionRef}
      id="services-section"
      className="dark-section"
      style={{ padding: "6rem 0", position: "relative", overflow: "hidden" }}
    >
      {/* Background video (parallax) */}
      <ParallaxVideo src="/videos/Rippling_Water_Surface_Loop.mp4" />
      {/* Deep overlay — keeps cards readable */}
      <div
        className="video-overlay"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.82) 0%, rgba(10,10,10,0.78) 100%)",
        }}
      />

      <div className="section-container" style={{ position: "relative", zIndex: 2 }}>
        <AnimatedSection style={{ textAlign: "center", marginBottom: "3rem" }}>
          <div className="label" style={{ marginBottom: "0.75rem" }}>Our Expertise</div>
          <h2 style={{ marginBottom: "1rem", color: "#f9fafb" }}>
            How we can <span className="gradient-text">help</span>
          </h2>
          <p style={{ maxWidth: "560px", margin: "0 auto", color: "#9ca3af" }}>
            Practical, tailored monitoring, investigation and advice across air, water, soil and
            workplace safety. Select a category to see our services.
          </p>
        </AnimatedSection>

        {/* ── Category Tabs ── */}
        <AnimatedSection delay={0.1}>
          <div style={{ display: "flex", justifyContent: "center", gap: "0.75rem", marginBottom: "2.5rem", flexWrap: "wrap" }}>
            {categoryOrder.map((key) => {
              const meta = categoryMeta[key];
              const isActive = activeCategory === key;
              return (
                <button
                  key={key}
                  onClick={() => setActiveCategory(key)}
                  className="services-tab"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    padding: "0.625rem 1.25rem",
                    borderRadius: "8px",
                    background: isActive ? `${meta.color}22` : "rgba(255,255,255,0.06)",
                    border: `1.5px solid ${isActive ? meta.color : "rgba(255,255,255,0.12)"}`,
                    color: isActive ? meta.color : "#9ca3af",
                    fontFamily: "var(--font-heading)",
                    fontWeight: isActive ? 600 : 500,
                    fontSize: "0.9rem",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    backdropFilter: "blur(8px)",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.borderColor = meta.color;
                      e.currentTarget.style.color = meta.color;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
                      e.currentTarget.style.color = "#9ca3af";
                    }
                  }}
                >
                  {meta.icon}
                  {meta.label}
                </button>
              );
            })}
          </div>
        </AnimatedSection>

        {/* ── Services Dashboard ── */}
        <AnimatedSection delay={0.2}>
          <div className="services-dashboard-grid" style={{ marginTop: "1rem" }}>
            
            {/* Left Menu Pane */}
            <div className="services-menu-list">
              {filtered.map((service, index) => {
                const serviceCat = categoryMeta[service.category];
                const isActive = index === activeServiceIndex;
                return (
                  <button
                    key={service.title}
                    onClick={() => setActiveServiceIndex(index)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      width: "100%",
                      padding: "1rem 1.25rem",
                      background: isActive ? `${serviceCat.color}18` : "rgba(255, 255, 255, 0.02)",
                      border: "1px solid",
                      borderColor: isActive ? serviceCat.color : "rgba(255, 255, 255, 0.06)",
                      borderLeft: `4px solid ${isActive ? serviceCat.color : "transparent"}`,
                      borderRadius: "var(--radius-sm)",
                      color: isActive ? "#ffffff" : "#a1aab8",
                      cursor: "pointer",
                      textAlign: "left",
                      fontFamily: "var(--font-heading)",
                      fontWeight: isActive ? 600 : 500,
                      fontSize: "0.9375rem",
                      transition: "all 0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.15)";
                        e.currentTarget.style.background = "rgba(255, 255, 255, 0.04)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.06)";
                        e.currentTarget.style.background = "rgba(255, 255, 255, 0.02)";
                      }
                    }}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: "0.875rem" }}>
                      <span style={{ color: isActive ? serviceCat.color : "#6b7280", display: "flex", alignItems: "center" }}>
                        {service.icon}
                      </span>
                      <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{service.title}</span>
                    </span>
                    <ArrowRight 
                      size={16} 
                      style={{ 
                        transform: isActive ? "translateX(2px)" : "none", 
                        color: isActive ? serviceCat.color : "rgba(255, 255, 255, 0.15)",
                        transition: "all 0.2s",
                        flexShrink: 0
                      }} 
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Details Pane */}
            <div style={{ position: "relative" }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.title}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="card"
                  style={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    background: `linear-gradient(180deg, ${hexToRgba(cat.color, 0.15)} 0%, rgba(255,255,255,0.03) 100%)`,
                    backdropFilter: "blur(16px)",
                    WebkitBackdropFilter: "blur(16px)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    borderLeft: `5px solid ${cat.color}`,
                    padding: "2.5rem",
                  }}
                >
                  <div>
                    {/* Header Row */}
                    <div style={{ display: "flex", alignItems: "center", justifyItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
                      <span style={{ 
                        color: cat.color, 
                        fontSize: "0.75rem", 
                        fontWeight: 700, 
                        letterSpacing: "0.15em", 
                        textTransform: "uppercase" 
                      }}>
                        {cat.label}
                      </span>
                      <div style={{ 
                        width: "48px", 
                        height: "48px", 
                        borderRadius: "var(--radius-sm)", 
                        background: `${cat.color}15`, 
                        color: cat.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0
                      }}>
                        {activeService.icon}
                      </div>
                    </div>

                    {/* Title & Description */}
                    <h3 style={{ fontSize: "1.75rem", color: "#f9fafb", marginBottom: "1rem", lineHeight: 1.25 }}>
                      {activeService.title}
                    </h3>
                    <p style={{ color: "#d1d5db", fontSize: "0.9375rem", lineHeight: 1.7, marginBottom: "2rem" }}>
                      {activeService.desc}
                    </p>

                    {/* Features List */}
                    <div style={{ marginBottom: "2.5rem" }}>
                      <h4 style={{ 
                        fontSize: "0.8125rem", 
                        color: "#9ca3af", 
                        textTransform: "uppercase", 
                        letterSpacing: "0.1em", 
                        fontWeight: 600,
                        marginBottom: "1rem"
                      }}>
                        Core Services Included:
                      </h4>
                      <ul className="capabilities-grid" style={{ listStyle: "none", padding: 0 }}>
                        {activeService.features.map((feat) => (
                          <li key={feat} style={{ display: "flex", alignItems: "center", gap: "0.6rem", fontSize: "0.875rem", color: "#e5e7eb" }}>
                            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: cat.color, flexShrink: 0 }} />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Actions */}
                  <div 
                    className="services-card-actions"
                    style={{ 
                      // Pass theme variables to children buttons
                      ["--theme-color" as any]: cat.color,
                      ["--theme-glow" as any]: hexToRgba(cat.color, 0.4),
                      ["--theme-border" as any]: hexToRgba(cat.color, 0.4),
                      ["--theme-bg-hover" as any]: `${cat.color}15`,
                    }}
                  >
                    <Link href="/contact" className="btn-themed-primary">
                      Request Assessment
                    </Link>
                    <Link href={activeService.href} className="btn-themed-outline">
                      View Specifications <ArrowRight size={16} />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.3} style={{ textAlign: "center", marginTop: "3rem" }}>
          <Link href="/services" className="btn-primary">
            View All Services <ArrowRight size={18} />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}



/* ────────── CTA SECTION (DARK) ────────── */

function CTASection() {
  return (
    <section className="dark-section" style={{ position: "relative", padding: "5rem 0", overflow: "hidden" }}>
      {/* Background video (parallax) */}
      <ParallaxVideo src="/videos/Cinematic_Australian_Sky_Timelapse.mp4" />
      <div
        className="video-overlay"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,10,12,0.72) 0%, rgba(8,10,12,0.9) 100%)",
        }}
      />

      <div className="section-container" style={{ position: "relative", zIndex: 2 }}>
        <AnimatedSection style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto" }}>
          <div className="label" style={{ marginBottom: "0.75rem" }}>Work With Us</div>
          <h2 style={{ marginBottom: "1.5rem" }}>
            Got an environmental question <span className="gradient-text">or a deadline?</span>
          </h2>
          <p style={{ marginBottom: "1.5rem", fontSize: "1.0625rem" }}>
            Whether you manage an industrial site, a council asset or a development, we&apos;ll work out what you need and give you a straightforward plan. We are adaptable and can respond when it&apos;s urgent.
          </p>

          {/* Industry tags */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", justifyContent: "center", marginBottom: "2rem" }}>
            {["Major Industries", "Government Agencies", "Property Developers", "Construction", "Civil Contractors", "Small Business"].map((ind) => (
              <span key={ind} style={{ padding: "0.375rem 0.75rem", borderRadius: "var(--radius-sm)", border: "1px solid var(--dark-border)", background: "rgba(30, 77, 43, 0.15)", fontSize: "0.8125rem" }}>
                {ind}
              </span>
            ))}
          </div>

          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact" className="btn-primary">
              Request a quote <ArrowRight size={18} />
            </Link>
            <a href={PHONE_HREF} className="btn-outline">
              <Phone size={18} /> Call {PHONE}
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ────────── PAGE ────────── */

export default function HomePage() {
  const servicesRef = useRef<HTMLElement | null>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryKey | null>("water");

  const scrollToServices = useCallback((cat: CategoryKey) => {
    setActiveCategory(cat);
    // Small delay so the state update renders the tab before scroll
    setTimeout(() => {
      servicesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  }, []);

  return (
    <>
      <HeroSection onCategoryClick={scrollToServices} />
      <ScrollScrubFilm />
      <AboutStrip />
      <ServicesSection
        sectionRef={servicesRef}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />

      <CTASection />
    </>
  );
}
