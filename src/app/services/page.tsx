"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Waves, Mountain, Wind, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { categoryColors } from "@/data/categories";
import { servicesData } from "@/data/services";
import { useLiteMedia, posterFor } from "@/components/useLiteMedia";
import { PHONE } from "@/data/contact";

/* ────────── DATA ────────── */

const categories = [
    { id: "water", label: "Water", icon: <Waves size={20} />, color: categoryColors.water, bgGradient: "var(--gradient-water)" },
    { id: "air", label: "Air & Environment", icon: <Wind size={20} />, color: categoryColors.air, bgGradient: "var(--gradient-sky)" },
    { id: "soil", label: "Soil & Land", icon: <Mountain size={20} />, color: categoryColors.soil, bgGradient: "var(--gradient-earth)" },
];

const hexToRgba = (hex: string, alpha: number) => {
    const clean = hex.replace("#", "");
    const normalized = clean.length === 3
        ? clean.split("").map((char) => char + char).join("")
        : clean;
    const value = Number.parseInt(normalized, 16);
    const red = (value >> 16) & 255;
    const green = (value >> 8) & 255;
    const blue = value & 255;
    return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
};

const allServices = servicesData.map((s) => ({
    id: s.id,
    category: s.category,
    title: s.title,
    description: s.shortDesc,
    features: s.capabilities.slice(0, 4),
}));

/* ────────── PAGE ────────── */

export default function ServicesPage() {
    const [activeTab, setActiveTab] = useState("water");
    const lite = useLiteMedia();

    const activeCategory = categories.find((c) => c.id === activeTab) || categories[0];
    const filteredServices = allServices.filter((s) => s.category === activeTab);

    return (
        <div style={{ minHeight: "100vh", position: "relative" }}>
            {/* Dynamic gradient (fallback + tint) */}
            <motion.div
                animate={{ background: activeCategory.bgGradient }}
                transition={{ duration: 1, ease: "easeInOut" }}
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    zIndex: -2,
                }}
            />

            {/* Cinematic video layer (subtle, sits behind content) */}
            <div style={{ position: "fixed", inset: 0, zIndex: -1, overflow: "hidden" }}>
                <video
                    key={lite ? "still" : "video"}
                    poster={posterFor("/videos/Services_Aerial_Loop.mp4")}
                    autoPlay
                    muted
                    loop
                    playsInline
                    style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.55 }}
                >
                    {!lite && <source src="/videos/Services_Aerial_Loop.mp4" type="video/mp4" />}
                    {/* Fallback to an existing clip until the dedicated loop is added */}
                    {!lite && <source src="/videos/Australian_Bushland_River_Drone.mp4" type="video/mp4" />}
                </video>
                <motion.div
                    animate={{ background: activeCategory.bgGradient }}
                    transition={{ duration: 1, ease: "easeInOut" }}
                    style={{ position: "absolute", inset: 0, opacity: 0.5, mixBlendMode: "multiply" }}
                />
                <div style={{ position: "absolute", inset: 0, background: "rgba(10,12,15,0.3)" }} />
            </div>

            <div style={{ paddingTop: "120px", paddingBottom: "6rem", position: "relative", zIndex: 1 }}>
                <div className="section-container">

                    {/* Header */}
                    <div style={{ textAlign: "center", marginBottom: "4rem" }}>
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            style={{ marginBottom: "1rem", color: "var(--text-primary)" }}
                        >
                            How we can help
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                            style={{ color: "var(--text-secondary)", fontSize: "1.1rem", maxWidth: "600px", margin: "0 auto" }}
                        >
                            Every site is different, so we shape our services around yours: a one-off assessment, a
                            regular monitoring program or something in between. Choose a category to see what&apos;s
                            included, or call us and we&apos;ll point you in the right direction.
                        </motion.p>
                    </div>

                    {/* Tabs */}
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "center",
                            flexWrap: "wrap",
                            gap: "1rem",
                            marginBottom: "4rem"
                        }}
                    >
                        {categories.map((cat) => {
                            const isActive = activeTab === cat.id;
                            return (
                                <button
                                    key={cat.id}
                                    onClick={() => setActiveTab(cat.id)}
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "0.5rem",
                                        padding: "0.75rem 1.5rem",
                                        borderRadius: "8px",
                                        background: isActive ? "rgba(255,255,255,0.05)" : "transparent",
                                        border: `1px solid ${isActive ? cat.color : "rgba(255,255,255,0.1)"}`,
                                        color: isActive ? cat.color : "var(--text-secondary)",
                                        fontFamily: "var(--font-heading)",
                                        fontWeight: isActive ? 600 : 500,
                                        fontSize: "1rem",
                                        cursor: "pointer",
                                        transition: "all 0.3s ease",
                                    }}
                                    onMouseEnter={(e) => {
                                        if (!isActive) {
                                            e.currentTarget.style.borderColor = cat.color;
                                            e.currentTarget.style.color = cat.color;
                                        }
                                    }}
                                    onMouseLeave={(e) => {
                                        if (!isActive) {
                                            e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                                            e.currentTarget.style.color = "var(--text-secondary)";
                                        }
                                    }}
                                >
                                    {cat.icon}
                                    {cat.label}
                                </button>
                            );
                        })}
                    </div>

                    {/* Services Grid (Animated Transition) */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.4 }}
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fill, minmax(min(340px, 100%), 1fr))",
                                gap: "2rem",
                            }}
                        >
                            {filteredServices.map((service, idx) => (
                                <motion.div
                                    key={service.title}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                                    className="glass"
                                    style={{
                                        padding: "2rem",
                                        borderRadius: "12px",
                                        borderTop: `3px solid ${activeCategory.color}`,
                                        background: `linear-gradient(180deg, ${hexToRgba(activeCategory.color, 0.20)} 0%, rgba(9,12,17,0.88) 100%)`,
                                        backdropFilter: "blur(14px)",
                                        WebkitBackdropFilter: "blur(14px)",
                                        display: "flex",
                                        flexDirection: "column",
                                    }}
                                >
                                    <h3 style={{ fontSize: "1.25rem", marginBottom: "1rem", color: "var(--text-primary)" }}>
                                        {service.title}
                                    </h3>
                                    <p style={{ color: "#d1d9e3", fontSize: "0.95rem", lineHeight: 1.6, marginBottom: "1.5rem" }}>
                                        {service.description}
                                    </p>

                                    <ul style={{ listStyle: "none", padding: 0, margin: "0 0 2rem 0", flexGrow: 1 }}>
                                        {service.features.map((feature, i) => (
                                            <li
                                                key={i}
                                                style={{
                                                    display: "flex",
                                                    alignItems: "flex-start",
                                                    gap: "0.5rem",
                                                    color: "#cbd5e1",
                                                    fontSize: "0.85rem",
                                                    marginBottom: "0.5rem"
                                                }}
                                            >
                                                <CheckCircle2 size={16} color={activeCategory.color} style={{ flexShrink: 0, marginTop: "2px" }} />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>

                                    <Link
                                        href={`/services/${service.id}`}
                                        style={{
                                            display: "inline-flex",
                                            alignItems: "center",
                                            gap: "0.5rem",
                                            color: activeCategory.color,
                                            textDecoration: "none",
                                            fontWeight: 600,
                                            fontSize: "0.9rem",
                                        }}
                                    >
                                        View Details <ArrowRight size={16} />
                                    </Link>
                                </motion.div>
                            ))}
                        </motion.div>
                    </AnimatePresence>

                    {/* Bottom CTA */}
                    <div style={{ textAlign: "center", marginTop: "6rem" }}>
                        <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem" }}>
                            Not sure what you need, or don&apos;t see it here? Give us a call on {PHONE} and we&apos;ll help you work out the right starting point.
                        </p>
                        <Link href="/contact" className="btn-primary">
                            Contact Us to Discuss <ArrowRight size={18} />
                        </Link>
                    </div>

                </div>
            </div>
        </div>
    );
}
