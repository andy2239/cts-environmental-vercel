import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact CTS Environmental in Waurn Ponds, Geelong. Call 1300 085 028 or send an enquiry. Urgent field response available.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: "Contact Us | CTS Environmental", description: "Contact CTS Environmental in Waurn Ponds, Geelong. Call 1300 085 028 or send an enquiry. Urgent field response available.", images: ["/og-image.jpg"] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
