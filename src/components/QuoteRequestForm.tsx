"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

interface QuoteRequestFormProps {
    serviceName: string;
    themeColor: string;
}

export default function QuoteRequestForm({ serviceName, themeColor }: QuoteRequestFormProps) {
    const [isSubmitted, setIsSubmitted] = useState(false);

    if (isSubmitted) {
        return (
            <div style={{ padding: "1.5rem", textAlign: "center", background: "var(--glass-bg-light)", borderRadius: "8px", border: "1px solid var(--glass-border)" }}>
                <CheckCircle2 size={40} color={themeColor} style={{ margin: "0 auto 0.75rem" }} />
                <h4 style={{ fontSize: "1.05rem", marginBottom: "0.4rem" }}>Request Sent!</h4>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                    Thanks for reaching out. One of our {serviceName} experts will be in touch shortly.
                </p>
                <button
                    onClick={() => setIsSubmitted(false)}
                    className="btn-outline"
                    style={{ marginTop: "1.25rem", width: "100%", justifyContent: "center" }}
                >
                    Request Another Quote
                </button>
            </div>
        );
    }

    return (
        <form
            onSubmit={async (e) => {
                e.preventDefault();
                const form = e.currentTarget;
                const formData = new FormData(form);

                try {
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
                        alert("Something went wrong. Please try again.");
                    }
                } catch (error) {
                    setIsSubmitted(true);
                    form.reset();
                }
            }}
            style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "1rem" }}
        >
            <input type="hidden" name="service" value={serviceName} />
            <input type="hidden" name="_subject" value={`Quote Request: ${serviceName}`} />

            <div>
                <label htmlFor="quoteName" style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.85rem", color: "var(--text-secondary)" }}>Full Name</label>
                <input type="text" id="quoteName" name="name" className="form-input" placeholder="Jane Doe" required />
            </div>

            <div>
                <label htmlFor="quoteEmail" style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.85rem", color: "var(--text-secondary)" }}>Email Address</label>
                <input type="email" id="quoteEmail" name="email" className="form-input" placeholder="jane@company.com" required />
            </div>

            <div>
                <label htmlFor="quotePhone" style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.85rem", color: "var(--text-secondary)" }}>Phone Number</label>
                <input type="tel" id="quotePhone" name="phone" className="form-input" placeholder="04XX XXX XXX" />
            </div>

            <div>
                <label htmlFor="quoteMessage" style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.85rem", color: "var(--text-secondary)" }}>Project Details</label>
                <textarea id="quoteMessage" name="message" className="form-input" rows={4} placeholder="Tell us about your site and requirements..." required></textarea>
            </div>

            <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center", background: themeColor, color: "#000" }}>
                Request a Quote
            </button>
        </form>
    );
}
