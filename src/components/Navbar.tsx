"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { PHONE, PHONE_HREF } from "@/data/contact";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/contact", label: "Contact" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const pathname = usePathname();
    const isHome = pathname === "/";

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    /* A link to the page you are already on doesn't move the page, so scroll up ourselves. */
    const scrollTopIfCurrent = (href: string) => (e: React.MouseEvent) => {
        if (href !== pathname || e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        // Wait for the mobile menu to close first, or its animation cuts the scroll short.
        setTimeout(() => window.scrollTo({ top: 0 }), isMobileOpen ? 400 : 0);
    };

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 1000,
                    padding: isScrolled ? "0.625rem 0" : "1rem 0",
                    /* ─── Transparent → glass on scroll ─── */
                    background: isScrolled || !isHome
                        ? "rgba(4, 18, 9, 0.95)"
                        : "transparent",
                    backdropFilter: isScrolled || !isHome ? "blur(18px) saturate(180%)" : "none",
                    WebkitBackdropFilter: isScrolled || !isHome ? "blur(18px) saturate(180%)" : "none",
                    borderBottom: isScrolled || !isHome
                        ? "1px solid rgba(255, 255, 255, 0.1)"
                        : "none",
                    boxShadow: isScrolled || !isHome
                        ? "0 4px 32px rgba(0, 0, 0, 0.4)"
                        : "none",
                    transition: "all 0.35s ease",
                }}
            >
                <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>

                    {/* Logo — mark goes white → brand green once nav turns solid; text stays white */}
                    <Link href="/" onClick={scrollTopIfCurrent("/")} style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "0.7rem", minWidth: 0 }}>
                        <img
                            src="/logo-mark.webp"
                            alt="CTS Environmental logo"
                            style={{
                                height: "42px",
                                width: "auto",
                                filter: isScrolled || !isHome ? "none" : "brightness(0) invert(1)",
                                transition: "filter 0.35s ease",
                                flexShrink: 0,
                            }}
                        />
                        <span className="nav-logo-text" style={{ display: "flex", flexDirection: "column", lineHeight: 1, minWidth: 0 }}>
                            <span style={{ color: "#ffffff", fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1.05rem", letterSpacing: "0.04em", whiteSpace: "nowrap" }}>
                                CTS ENVIRONMENTAL
                            </span>
                            <span style={{ color: "rgba(255,255,255,0.72)", fontSize: "0.58rem", letterSpacing: "0.42em", marginTop: "0.32rem", fontWeight: 500, whiteSpace: "nowrap" }}>
                                AIR WATER SOIL
                            </span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="nav-desktop" style={{ alignItems: "center", gap: "2rem" }}>
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={scrollTopIfCurrent(link.href)}
                                style={{
                                    textDecoration: "none",
                                    color: "rgba(255,255,255,0.88)",
                                    fontFamily: "'Inter', sans-serif",
                                    fontWeight: 500,
                                    fontSize: "0.9375rem",
                                    transition: "color 0.2s ease",
                                    textShadow: "0 1px 3px rgba(0,0,0,0.3)",
                                }}
                                onMouseEnter={(e) => (e.currentTarget.style.color = "#4ade80")}
                                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.88)")}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Link
                            href={PHONE_HREF}
                            style={{
                                padding: "0.5rem 1.125rem",
                                fontSize: "0.875rem",
                                background: "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
                                color: "white",
                                borderRadius: "3px",
                                textDecoration: "none",
                                fontWeight: 500,
                                display: "flex",
                                alignItems: "center",
                                gap: "0.375rem",
                                boxShadow: "0 0 14px rgba(34,197,94,0.4)",
                            }}
                        >
                            <Phone size={14} />
                            {PHONE}
                        </Link>
                    </div>

                    {/* Mobile Hamburger */}
                    <button
                        className="nav-hamburger"
                        onClick={() => setIsMobileOpen(!isMobileOpen)}
                        style={{ background: "none", border: "none", color: "white", cursor: "pointer", padding: "0.5rem" }}
                        aria-label="Toggle menu"
                    >
                        {isMobileOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMobileOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            style={{
                                background: "rgba(4, 18, 9, 0.96)",
                                backdropFilter: "blur(20px)",
                                WebkitBackdropFilter: "blur(20px)",
                                padding: "1.5rem",
                                borderTop: "1px solid rgba(34,197,94,0.22)",
                            }}
                        >
                            {navLinks.map((link, i) => (
                                <motion.div key={link.href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}>
                                    <Link
                                        href={link.href}
                                        onClick={(e) => {
                                            setIsMobileOpen(false);
                                            scrollTopIfCurrent(link.href)(e);
                                        }}
                                        style={{
                                            display: "block",
                                            padding: "0.75rem 0",
                                            color: "#4ade80",
                                            textDecoration: "none",
                                            fontWeight: 600,
                                            fontSize: "1.1rem",
                                            borderBottom: "1px solid rgba(255,255,255,0.07)",
                                        }}
                                    >
                                        {link.label}
                                    </Link>
                                </motion.div>
                            ))}
                            <Link
                                href={PHONE_HREF}
                                style={{
                                    marginTop: "1rem",
                                    padding: "0.75rem",
                                    background: "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
                                    color: "white",
                                    borderRadius: "3px",
                                    textDecoration: "none",
                                    fontWeight: 500,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: "0.375rem",
                                }}
                            >
                                <Phone size={14} /> Call {PHONE}
                            </Link>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.nav>

        </>
    );
}
