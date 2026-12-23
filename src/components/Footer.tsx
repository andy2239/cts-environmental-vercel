"use client";

import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { PHONE, PHONE_HREF, MOBILE, MOBILE_HREF, ABN } from "@/data/contact";

export default function Footer() {
    return (
        <footer style={{ background: "black", padding: "4rem 0 2rem" }}>
            <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "3rem" }}>
                {/* Brand */}
                <div>
                    <div style={{ marginBottom: "1rem" }}>
                        <img src="/logo-full-white.webp" alt="CTS Environmental Logo" style={{ width: "100%", maxWidth: "260px", height: "auto" }} />
                    </div>
                    <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.9rem", lineHeight: "1.7" }}>
                        Environmental consulting services you can call directly. Air, water, soil and workplace safety services across Victoria since 2004.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 style={{ fontSize: "0.9rem", marginBottom: "1rem", color: "white", fontWeight: 600, letterSpacing: "0.03em", textTransform: "uppercase" }}>
                        Quick Links
                    </h4>
                    {[
                        { href: "/", label: "Home" },
                        { href: "/about", label: "About Us" },
                        { href: "/services", label: "Our Services" },
                        { href: "/contact", label: "Contact Us" },
                    ].map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            style={{ display: "block", color: "rgba(255,255,255,0.7)", textDecoration: "none", padding: "0.35rem 0", fontSize: "0.9rem", transition: "color 0.2s" }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
                            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.7)")}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                {/* Services */}
                <div>
                    <h4 style={{ fontSize: "0.9rem", marginBottom: "1rem", color: "white", fontWeight: 600, letterSpacing: "0.03em", textTransform: "uppercase" }}>
                        Services
                    </h4>
                    {[
                        { name: "Water & Wastewater", href: "/services/water-wastewater" },
                        { name: "Groundwater & Hydrogeology", href: "/services/groundwater" },
                        { name: "Hydrometry & Water Measurement", href: "/services/hydrometry" },
                        { name: "Bathymetry & Hydrographic Survey", href: "/services/bathymetric" },
                        { name: "Drone Surveying & Mapping", href: "/services/drone-mapping" },
                        { name: "Soil & Contaminated Land", href: "/services/contaminated-land" },
                        { name: "Air Quality, Odour, Dust & Noise", href: "/services/air-quality" },
                        { name: "Occupational Hygiene", href: "/services/occupational-hygiene" },
                    ].map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            style={{ display: "block", color: "rgba(255,255,255,0.7)", textDecoration: "none", padding: "0.35rem 0", fontSize: "0.9rem", transition: "color 0.2s" }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
                            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.7)")}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Contact */}
                <div>
                    <h4 style={{ fontSize: "0.9rem", marginBottom: "1rem", color: "white", fontWeight: 600, letterSpacing: "0.03em", textTransform: "uppercase" }}>
                        Contact Us
                    </h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                        <a href={PHONE_HREF} style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.85)", textDecoration: "none", fontSize: "0.9rem" }}>
                            <Phone size={16} style={{ color: "rgba(255,255,255,0.6)" }} />
                            {PHONE}
                        </a>
                        <a href={MOBILE_HREF} style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.85)", textDecoration: "none", fontSize: "0.9rem" }}>
                            <Phone size={16} style={{ color: "rgba(255,255,255,0.6)" }} />
                            {MOBILE}
                        </a>
                        <a href="mailto:sales@ctsenvironmental.com.au" style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.85)", textDecoration: "none", fontSize: "0.9rem" }}>
                            <Mail size={16} style={{ color: "rgba(255,255,255,0.6)" }} />
                            sales@ctsenvironmental.com.au
                        </a>
                        <div style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem", color: "rgba(255,255,255,0.7)", fontSize: "0.9rem" }}>
                            <MapPin size={16} style={{ color: "rgba(255,255,255,0.6)", marginTop: "3px", flexShrink: 0 }} />
                            5-7 Brentwood Way, Waurn Ponds VIC 3216
                        </div>
                        <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.9rem" }}>ABN {ABN}</div>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div style={{ maxWidth: "1200px", margin: "3rem auto 0", padding: "1.5rem 1.5rem 0", borderTop: "1px solid rgba(255,255,255,0.1)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem", color: "rgba(255,255,255,0.5)", fontSize: "0.8rem" }}>
                <span>© {new Date().getFullYear()} CTS Environmental Pty. Ltd. All rights reserved.</span>
                <Link href="/privacy-policy" style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none" }}>Privacy Policy</Link>
            </div>
        </footer>
    );
}
