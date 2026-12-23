import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact CTS Environmental in Waurn Ponds, Geelong. Call +61 412 603 423 or send an enquiry. Emergency field response available 24/7.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: "Contact Us | CTS Environmental", description: "Contact CTS Environmental in Waurn Ponds, Geelong. Call +61 412 603 423 or send an enquiry. Emergency field response available 24/7.", images: ["/og-image.jpg"] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
