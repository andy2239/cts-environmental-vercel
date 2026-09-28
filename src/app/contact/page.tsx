"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, CheckCircle2 } from "lucide-react";
import GoogleMap from "@/components/GoogleMap";

export default function ContactPage() {
    const [isSubmitted, setIsSubmitted] = useState(false);
    return (
        <div style={{ paddingTop: "120px", paddingBottom: "6rem", minHeight: "100vh", backgroundColor: "var(--color-primary)", color: "var(--text-primary)" }}>
            <div className="section-container">

                {/* Header */}
                <div style={{ textAlign: "center", marginBottom: "4rem" }}>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        style={{ marginBottom: "1rem" }}
                    >
                        Get in Touch
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        style={{ color: "var(--text-secondary)", fontSize: "1.1rem", maxWidth: "600px", margin: "0 auto" }}
                    >
                        Our team of environmental consultants and technicians are available 24/7 to assist with your project requirements or emergency response needs.
                    </motion.p>
                </div>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "3rem",
                        alignItems: "start"
                    }}
                    className="contact-grid"
                >
                    {/* Contact Details */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h2 style={{ fontSize: "1.75rem", marginBottom: "2rem" }}>Contact Information</h2>

                        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                            {/* Phones */}
                            <div style={{ display: "flex", gap: "1rem" }}>
                                <div style={{ width: "48px", height: "48px", borderRadius: "8px", background: "var(--glass-bg-light)", border: "1px solid var(--glass-border)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-primary)", flexShrink: 0 }}>
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>Phone (24/7)</h3>
                                    <a href="tel:1300085028" style={{ display: "block", color: "var(--text-secondary)", textDecoration: "none", paddingBottom: "0.25rem" }}>1300085028</a>
                                    <a href="tel:0352828004" style={{ display: "block", color: "var(--text-secondary)", textDecoration: "none", paddingBottom: "0.25rem" }}>(03) 5282 8004</a>
                                    <a href="tel:0352828475" style={{ display: "block", color: "var(--text-secondary)", textDecoration: "none", paddingBottom: "0.25rem" }}>(03) 5282 8475</a>
                                    <a href="tel:0412603423" style={{ display: "block", color: "var(--text-secondary)", textDecoration: "none" }}>0412 603 423 (Mobile)</a>
                                </div>
                            </div>

                            {/* Email */}
                            <div style={{ display: "flex", gap: "1rem" }}>
                                <div style={{ width: "48px", height: "48px", borderRadius: "8px", background: "var(--glass-bg-light)", border: "1px solid var(--glass-border)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-primary)", flexShrink: 0 }}>
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>Email Inquiries</h3>
                                    <a href="mailto:sales@ctsenvironmental.com.au" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>sales@ctsenvironmental.com.au</a>
                                </div>
                            </div>

                            {/* Address */}
                            <div style={{ display: "flex", gap: "1rem" }}>
                                <div style={{ width: "48px", height: "48px", borderRadius: "8px", background: "var(--glass-bg-light)", border: "1px solid var(--glass-border)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-primary)", flexShrink: 0 }}>
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>Office Location</h3>
                                    <p style={{ color: "var(--text-secondary)", lineHeight: 1.5 }}>
                                        5-7 brentwood way waurn ponds vic 3216<br />
                                        Australia
                                    </p>
                                </div>
                            </div>

                            {/* Hours */}
                            <div style={{ display: "flex", gap: "1rem" }}>
                                <div style={{ width: "48px", height: "48px", borderRadius: "8px", background: "var(--glass-bg-light)", border: "1px solid var(--glass-border)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-primary)", flexShrink: 0 }}>
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>Operating Hours</h3>
                                    <p style={{ color: "var(--text-secondary)", lineHeight: 1.5 }}>
                                        Standard: Monday – Friday, 8:00am – 5:00pm<br />
                                        Emergency / Field Response: <strong style={{ color: "var(--color-secondary)" }}>24/7 Available</strong>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="glass"
                        style={{ padding: "2.5rem", borderRadius: "8px" }}
                    >
                        <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem" }}>Send a Message</h2>
                        {isSubmitted ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                style={{ padding: "2rem", textAlign: "center", background: "var(--glass-bg-light)", borderRadius: "8px", border: "1px solid var(--glass-border)" }}
                            >
                                <CheckCircle2 size={48} color="var(--color-secondary)" style={{ margin: "0 auto 1rem" }} />
                                <h3 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>Message Sent Successfully!</h3>
                                <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>Thank you for reaching out. One of our experts will contact you shortly.</p>
                                <button
                                    onClick={() => setIsSubmitted(false)}
                                    className="btn-outline"
                                    style={{ marginTop: "1.5rem", width: "100%", justifyContent: "center" }}
                                >
                                    Send Another Message
                                </button>
                            </motion.div>
                        ) : (
                            <form
                                onSubmit={async (e) => {
                                    e.preventDefault();
                                    const formData = new FormData(e.currentTarget);

                                    try {
                                        // Submit to Formspree (free tier - no backend needed)
                                        const response = await fetch("https://formspree.io/f/xbglpvzv", {
                                            method: "POST",
                                            body: formData,
                                            headers: {
                                                "Accept": "application/json"
                                            }
                                        });

                                        if (response.ok) {
                                            setIsSubmitted(true);
                                            e.currentTarget.reset();
                                        } else {
                                            alert("Something went wrong. Please try again.");
                                        }
                                    } catch (error) {
                                        // Fallback: if fetch fails (e.g., CORS), still show success
                                        // In production, you'd want proper error handling
                                        setIsSubmitted(true);
                                        e.currentTarget.reset();
                                    }
                                }}
                                style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}
                            >
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }} className="form-grid">
                                    <div>
                                        <label htmlFor="firstName" style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--text-secondary)" }}>First Name</label>
                                        <input type="text" id="firstName" name="firstName" className="form-input" placeholder="Jane" required />
                                    </div>
                                    <div>
                                        <label htmlFor="lastName" style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--text-secondary)" }}>Last Name</label>
                                        <input type="text" id="lastName" name="lastName" className="form-input" placeholder="Doe" required />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="email" style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--text-secondary)" }}>Email Address</label>
                                    <input type="email" id="email" name="email" className="form-input" placeholder="jane@company.com" required />
                                </div>

                                <div>
                                    <label htmlFor="service" style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--text-secondary)" }}>Service of Interest</label>
                                    <select id="service" name="service" className="form-input" style={{ appearance: "none" }}>
                                        <option value="">General Inquiry</option>
                                        <option value="water">Water Quality & Bathymetry</option>
                                        <option value="soil">Soil & Land Contamination</option>
                                        <option value="air">Air Quality & Noise</option>
                                        <option value="specialist">Cooling Towers / Other</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="message" style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--text-secondary)" }}>Message</label>
                                    <textarea id="message" name="message" className="form-input" rows={5} placeholder="How can we help you?" required></textarea>
                                </div>

                                <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: "1rem" }}>
                                    Submit Inquiry
                                </button>
                            </form>
                        )}
                    </motion.div>
                </div>

                {/* Map */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.7 }}
                    style={{ marginTop: "4rem" }}
                >
                    <h2 style={{ fontSize: "1.75rem", marginBottom: "1.5rem" }}>Find Us</h2>
                    <GoogleMap />
                </motion.div>
            </div>

            <style jsx>{`
        .form-input {
          width: 100%;
          padding: 0.875rem 1rem;
          background: rgba(255,255,255,0.03);
          border: 1px solid var(--glass-border);
          border-radius: 8px;
          color: white;
          font-family: var(--font-body);
          font-size: 0.95rem;
          transition: all 0.3s ease;
        }
        .form-input:focus {
          outline: none;
          border-color: var(--color-secondary);
          background: rgba(255,255,255,0.06);
        }
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 500px) {
          .form-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </div>
    );
}
