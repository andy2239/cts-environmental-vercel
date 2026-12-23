import { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: "Privacy Policy for CTS Environmental - how we collect, use, and protect your personal information.",
    alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
    return (
        <div style={{ minHeight: "100vh", backgroundColor: "var(--color-primary)", paddingTop: "100px", paddingBottom: "4rem" }}>
            <div className="section-container" style={{ maxWidth: "800px", margin: "0 auto" }}>
                <Link
                    href="/"
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        color: "var(--text-secondary)",
                        textDecoration: "none",
                        marginBottom: "2rem",
                        fontSize: "0.9rem"
                    }}
                >
                    <ChevronLeft size={16} /> Back to Home
                </Link>

                <h1 style={{ fontSize: "2.5rem", marginBottom: "1.5rem", color: "var(--text-primary)" }}>
                    Privacy Policy
                </h1>

                <div style={{ color: "var(--text-secondary)", lineHeight: 1.8, fontSize: "1rem", marginBottom: "2rem" }}>
                    <p style={{ marginBottom: "1rem" }}>
                        <strong>Last updated:</strong> March 30, 2026
                    </p>
                    <p style={{ marginBottom: "2rem" }}>
                        CTS Environmental Pty. Ltd. ("we", "our", or "us") is committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy outlines how we collect, use, disclose, and protect your information when you visit our website or engage with our services.
                    </p>
                </div>

                <div style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", borderRadius: "8px", padding: "2rem", marginBottom: "2rem" }}>
                    <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", color: "var(--text-primary)" }}>1. Information We Collect</h2>
                    <div style={{ color: "var(--text-secondary)", marginBottom: "1.5rem", paddingLeft: "1rem", borderLeft: "2px solid var(--color-secondary)" }}>
                        <p style={{ marginBottom: "1rem" }}>
                            <strong>Personal Information:</strong> Name, email address, phone number, and company details when you contact us or fill out forms.
                        </p>
                        <p style={{ marginBottom: "1rem" }}>
                            <strong>Technical Data:</strong> IP address, browser type, operating system, and pages visited on our website.
                        </p>
                        <p style={{ marginBottom: "1rem" }}>
                            <strong>Service-Related Information:</strong> Project details, site addresses, and environmental data when engaging our consulting services.
                        </p>
                    </div>
                </div>

                <div style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", borderRadius: "8px", padding: "2rem", marginBottom: "2rem" }}>
                    <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", color: "var(--text-primary)" }}>2. How We Use Your Information</h2>
                    <div style={{ color: "var(--text-secondary)", marginBottom: "1.5rem", paddingLeft: "1rem", borderLeft: "2px solid var(--color-secondary)" }}>
                        <p style={{ marginBottom: "1rem" }}>
                            We use the information we collect to:
                        </p>
                        <ul style={{ marginLeft: "1.5rem", marginTop: "0.5rem" }}>
                            <li style={{ marginBottom: "0.5rem" }}>Provide and deliver the services you request</li>
                            <li style={{ marginBottom: "0.5rem" }}>Respond to your inquiries and communications</li>
                            <li style={{ marginBottom: "0.5rem" }}>Manage our client relationships and projects</li>
                            <li style={{ marginBottom: "0.5rem" }}>Improve our website and services</li>
                            <li style={{ marginBottom: "0.5rem" }}>Comply with legal and regulatory obligations</li>
                        </ul>
                    </div>
                </div>

                <div style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", borderRadius: "8px", padding: "2rem", marginBottom: "2rem" }}>
                    <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", color: "var(--text-primary)" }}>3. Data Security</h2>
                    <div style={{ color: "var(--text-secondary)", marginBottom: "1.5rem", paddingLeft: "1rem", borderLeft: "2px solid var(--color-secondary)" }}>
                        <p style={{ marginBottom: "1rem" }}>
                            We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, loss, misuse, disclosure, or alteration. This includes encryption, secure server hosting, and access controls.
                        </p>
                    </div>
                </div>

                <div style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", borderRadius: "8px", padding: "2rem", marginBottom: "2rem" }}>
                    <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", color: "var(--text-primary)" }}>4. Data Retention</h2>
                    <div style={{ color: "var(--text-secondary)", marginBottom: "1.5rem", paddingLeft: "1rem", borderLeft: "2px solid var(--color-secondary)" }}>
                        <p style={{ marginBottom: "1rem" }}>
                            We retain your personal information only for as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required or permitted by law. Client data is retained for the duration of our business relationship plus applicable statutory retention periods.
                        </p>
                    </div>
                </div>

                <div style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", borderRadius: "8px", padding: "2rem", marginBottom: "2rem" }}>
                    <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", color: "var(--text-primary)" }}>5. Your Rights</h2>
                    <div style={{ color: "var(--text-secondary)", marginBottom: "1.5rem", paddingLeft: "1rem", borderLeft: "2px solid var(--color-secondary)" }}>
                        <p style={{ marginBottom: "1rem" }}>
                            You have the right to:
                        </p>
                        <ul style={{ marginLeft: "1.5rem", marginTop: "0.5rem" }}>
                            <li style={{ marginBottom: "0.5rem" }}>Access your personal information</li>
                            <li style={{ marginBottom: "0.5rem" }}>Request correction of inaccurate information</li>
                            <li style={{ marginBottom: "0.5rem" }}>Request deletion of your information</li>
                            <li style={{ marginBottom: "0.5rem" }}>Restrict processing of your information</li>
                            <li style={{ marginBottom: "0.5rem" }}>Object to processing of your information</li>
                            <li style={{ marginBottom: "0.5rem" }}>Withdraw consent where processing is based on consent</li>
                        </ul>
                        <p style={{ marginTop: "1rem" }}>
                            To exercise these rights, please contact us at <a href="mailto:sales@ctsenvironmental.com.au" style={{ color: "var(--color-secondary)", textDecoration: "underline" }}>sales@ctsenvironmental.com.au</a>.
                        </p>
                    </div>
                </div>

                <div style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", borderRadius: "8px", padding: "2rem", marginBottom: "2rem" }}>
                    <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", color: "var(--text-primary)" }}>6. Contact Us</h2>
                    <div style={{ color: "var(--text-secondary)", marginBottom: "1.5rem", paddingLeft: "1rem", borderLeft: "2px solid var(--color-secondary)" }}>
                        <p style={{ marginBottom: "1rem" }}>
                            If you have any questions about this Privacy Policy or our data practices, please contact:
                        </p>
                        <p style={{ marginBottom: "0.5rem" }}>
                            <strong>CTS Environmental Pty. Ltd.</strong>
                        </p>
                        <p style={{ marginBottom: "0.5rem" }}>
                            Email: <a href="mailto:sales@ctsenvironmental.com.au" style={{ color: "var(--color-secondary)", textDecoration: "underline" }}>sales@ctsenvironmental.com.au</a>
                        </p>
                        <p style={{ marginBottom: "0.5rem" }}>
                            Phone: +61 412 603 423
                        </p>
                        <p style={{ marginBottom: "0.5rem" }}>
                            Address: 5-7 Brentwood Way, Waurn Ponds, Victoria 3216, Australia
                        </p>
                        <p style={{ marginBottom: "0.5rem" }}>
                            ACN: 113663522
                        </p>
                        <p>
                            ABN: 28 020 658 282
                        </p>
                    </div>
                </div>

                <div style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", borderRadius: "8px", padding: "2rem" }}>
                    <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", color: "var(--text-primary)" }}>7. Changes to This Policy</h2>
                    <div style={{ color: "var(--text-secondary)", marginBottom: "1.5rem", paddingLeft: "1rem", borderLeft: "2px solid var(--color-secondary)" }}>
                        <p style={{ marginBottom: "1rem" }}>
                            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on our website and updating the "Last updated" date. Continued use of our website or services after such changes constitutes your acceptance of the new policy.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
}
