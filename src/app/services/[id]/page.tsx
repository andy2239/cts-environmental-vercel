import { Metadata } from "next";
import { servicesData, getServiceData } from "@/data/services";
import { notFound } from "next/navigation";
import Link from "next/link";
import { categoryColors } from "@/data/categories";
import { ArrowLeft, CheckCircle2, Phone } from "lucide-react";
import ServiceInfographic from "@/components/ServiceInfographic";
import QuoteRequestForm from "@/components/QuoteRequestForm";
import { PHONE, PHONE_HREF } from "@/data/contact";

/* Search results show about 155 characters, so use the first sentence
   and trim it at a word boundary if it is still too long. */
function shortDescription(text: string, max = 155): string {
    const first = text.split(/(?<=\.)\s/)[0].trim();
    if (first.length <= max) return first;
    const cut = first.slice(0, max - 1);
    return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:—–-]\s*$/, "") + "…";
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    const service = servicesData.find(s => s.id === id);
    if (!service) {
        return {
            title: "Service Not Found",
            description: "Environmental consulting services from CTS Environmental.",
        };
    }
    const description = shortDescription(service.description);
    return {
        title: service.title,
        description,
        alternates: { canonical: `/services/${service.id}` },
        openGraph: { url: `/services/${service.id}`, title: `${service.title} | CTS Environmental`, description, images: ["/og-image.jpg"] },
        keywords: [service.category, "environmental consulting", service.title.toLowerCase().replace(/\s+/g, ",")],
    };
}

export function generateStaticParams() {
    return servicesData.map((service) => ({
        id: service.id,
    }));
}

export default async function ServicePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const service = getServiceData(id);

    if (!service) {
        notFound();
    }

    // Use unified category colors from constants file
    const themeColor = categoryColors[service.category] || "#10B981";

    // Domain hero still (crisp, no human imagery)
    const heroImage =
        service.id === "drone-mapping"
            ? "/images/drone.webp"
            : service.category === "water"
                ? "/images/water.webp"
                : service.category === "soil"
                    ? "/images/soil.webp"
                    : "/images/air.webp";
    const themeGradient =
        service.category === "water"
            ? "var(--gradient-water)"
            : service.category === "soil"
                ? "var(--gradient-earth)"
                : service.category === "air"
                    ? "var(--gradient-sky)"
                    : "linear-gradient(180deg, #1E1B4B 0%, #0A2540 100%)";

    return (
        <div style={{ minHeight: "100vh", background: themeGradient }}>
            {/* Hero Banner */}
            <div
                style={{
                    height: "60vh",
                    minHeight: "440px",
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    paddingTop: "90px"
                }}
            >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={heroImage}
                    alt=""
                    aria-hidden="true"
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        opacity: 0.45
                    }}
                />
                {/* Scrim: left-weighted for text legibility + bottom fade into content */}
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        background: `linear-gradient(90deg, rgba(8,10,12,0.72) 0%, rgba(8,10,12,0.3) 55%, rgba(8,10,12,0.1) 100%), linear-gradient(180deg, rgba(8,10,12,0.3) 0%, rgba(8,10,12,0) 35%, ${service.category === "soil" ? "#2D1B00" : service.category === "air" ? "#0A2540" : service.category === "water" ? "#0C2D48" : "#0A2540"} 100%)`
                    }}
                />

                <div className="section-container" style={{ position: "relative", zIndex: 2, width: "100%" }}>
                    <Link
                        href="/services"
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            color: "#e2e8f0",
                            textDecoration: "none",
                            marginBottom: "1.5rem",
                            fontSize: "0.9rem",
                            textShadow: "0 1px 8px rgba(0,0,0,0.7)"
                        }}
                    >
                        <ArrowLeft size={16} /> Back to Services
                    </Link>

                    <div
                        style={{
                            color: themeColor,
                            textTransform: "uppercase",
                            letterSpacing: "0.1em",
                            fontWeight: 700,
                            fontSize: "0.85rem",
                            marginBottom: "0.5rem",
                            textShadow: "0 1px 10px rgba(0,0,0,0.8)"
                        }}
                    >
                        {service.id === "drone-mapping" ? "Survey & Mapping" : service.id === "occupational-hygiene" ? "Air & Workplace Health" : `${service.category} Division`}
                    </div>
                    <h1 style={{ color: "#f9fafb", textShadow: "0 2px 20px rgba(0,0,0,0.7)" }}>{service.title}</h1>
                    <p style={{ fontSize: "1.2rem", color: "#f1f5f9", fontWeight: 300, marginTop: "1rem", textShadow: "0 1px 10px rgba(0,0,0,0.6)" }}>
                        {service.tagline}
                    </p>
                </div>
            </div>

            {/* Content Section - Fixed grid using inline styles instead of Tailwind classes */}
            <div className="section-container" style={{ padding: "4rem 1.5rem 6rem" }}>
                <div className="service-content-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "4rem", alignItems: "start" }}>
                    {/* Main Description */}
                    <div>
                        <h2 style={{ marginBottom: "1.5rem", fontSize: "2rem", color: "var(--text-primary)" }}>Overview</h2>
                        <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", lineHeight: 1.8, marginBottom: "3rem" }}>
                            {service.description}
                        </p>

                        {/* Infographic */}
                        <div
                            className="glass-light"
                            style={{
                                padding: "2rem",
                                borderRadius: "10px",
                                marginBottom: "3rem",
                                borderTop: `3px solid ${themeColor}`,
                            }}
                        >
                            <ServiceInfographic type={service.infographic} color={themeColor} />
                        </div>

                        <h3 style={{ marginBottom: "1.5rem", fontSize: "1.5rem", color: "var(--text-primary)" }}>What we deliver</h3>
                        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "1rem" }}>
                            {service.subServices.map((sub) => (
                                <li
                                    key={sub.name}
                                    className="glass-light"
                                    style={{
                                        display: "flex",
                                        alignItems: "flex-start",
                                        gap: "1rem",
                                        padding: "1.25rem",
                                        borderRadius: "8px",
                                        borderLeft: `4px solid ${themeColor}`
                                    }}
                                >
                                    <CheckCircle2 color={themeColor} style={{ flexShrink: 0, marginTop: "2px" }} />
                                    <span>
                                        <strong style={{ color: "var(--text-primary)", fontSize: "1rem", display: "block", marginBottom: "0.25rem" }}>
                                            {sub.name}
                                        </strong>
                                        <span style={{ color: "var(--text-secondary)", fontSize: "0.92rem", lineHeight: 1.55 }}>
                                            {sub.desc}
                                        </span>
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Sidebar */}
                    <div
                        className="glass service-sidebar"
                        style={{
                            padding: "2rem",
                            position: "sticky",
                            top: "100px"
                        }}
                    >
                        <h3 style={{ marginBottom: "1rem", fontSize: "1.25rem", color: "var(--text-primary)" }}>Need this service?</h3>
                        <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", marginBottom: "2rem", lineHeight: 1.6 }}>
                            Tell us about your site and we&apos;ll explain how we&apos;d approach it. Call {PHONE} or request a quote.
                        </p>

                        <QuoteRequestForm serviceName={service.title} themeColor={themeColor} />

                        <a
                            href={PHONE_HREF}
                            className="btn-outline"
                            style={{ width: "100%", justifyContent: "center" }}
                        >
                            <Phone size={18} /> Call {PHONE}
                        </a>
                    </div>
                </div>
            </div>


        </div>
    );
}
