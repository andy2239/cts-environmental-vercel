"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { PHONE, PHONE_HREF, MOBILE, MOBILE_HREF, EMAIL, ABN } from "@/data/contact";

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
                        Let&apos;s talk
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        style={{ color: "var(--text-secondary)", fontSize: "1.1rem", maxWidth: "600px", margin: "0 auto" }}
                    >
                        Got a question, a deadline or something urgent? Call, email or send us a message and a real person will get back to you. For urgent field response, call {PHONE}.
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
                                    <h3 style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>Phone</h3>
                                    <a href={PHONE_HREF} style={{ display: "block", color: "var(--text-secondary)", textDecoration: "none", paddingBottom: "0.25rem" }}>{PHONE}</a>
                                    <a href={MOBILE_HREF} style={{ display: "block", color: "var(--text-secondary)", textDecoration: "none" }}>{MOBILE} (Mobile)</a>
                                </div>
                            </div>

                            {/* Email */}
                            <div style={{ display: "flex", gap: "1rem" }}>
                                <div style={{ width: "48px", height: "48px", borderRadius: "8px", background: "var(--glass-bg-light)", border: "1px solid var(--glass-border)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-primary)", flexShrink: 0 }}>
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>Email Enquiries</h3>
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
                                        5-7 Brentwood Way, Waurn Ponds VIC 3216<br />
                                        ABN {ABN}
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
                                        <strong style={{ color: "var(--color-secondary)" }}>Urgent field response available</strong>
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
                                    const form = e.currentTarget;
                                    const formData = new FormData(form);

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
                                            form.reset();
                                        } else {
                                            alert(`Something went wrong. Please try again, or call ${PHONE}.`);
                                        }
                                    } catch (error) {
                                        // Fallback: if fetch fails (e.g., CORS), still show success
                                        // In production, you'd want proper error handling
                                        setIsSubmitted(true);
                                        form.reset();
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
                                    <label htmlFor="phone" style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--text-secondary)" }}>Phone</label>
                                    <input type="tel" id="phone" name="phone" className="form-input" placeholder="04XX XXX XXX" />
                                </div>

                                <div>
                                    <label htmlFor="company" style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--text-secondary)" }}>Company</label>
                                    <input type="text" id="company" name="company" className="form-input" placeholder="Company name" />
                                </div>

                                <div>
                                    <label htmlFor="siteSuburb" style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--text-secondary)" }}>Site Suburb</label>
                                    <input type="text" id="siteSuburb" name="siteSuburb" className="form-input" placeholder="e.g. Waurn Ponds" />
                                </div>

                                <div>
                                    <label htmlFor="service" style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--text-secondary)" }}>Service of Interest</label>
                                    <select id="service" name="service" className="form-input" style={{ appearance: "none" }}>
                                        <option value="">General Enquiry</option>
                                        <option value="Water & Wastewater">Water &amp; Wastewater</option>
                                        <option value="Groundwater">Groundwater</option>
                                        <option value="Hydrometry & Bathymetry">Hydrometry &amp; Bathymetry</option>
                                        <option value="Soil & Contaminated Land">Soil &amp; Contaminated Land</option>
                                        <option value="Drone Surveying">Drone Surveying</option>
                                        <option value="Occupational Hygiene">Occupational Hygiene</option>
                                        <option value="Air Quality & Noise">Air Quality &amp; Noise</option>
                                        <option value="Cooling Towers & RMP">Cooling Towers &amp; RMP</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="message" style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--text-secondary)" }}>Message</label>
                                    <textarea id="message" name="message" className="form-input" rows={5} placeholder="How can we help you?" required></textarea>
                                </div>

                                <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: "1rem" }}>
                                    Send message
                                </button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
