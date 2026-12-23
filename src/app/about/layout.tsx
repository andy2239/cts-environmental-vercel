import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet CTS Environmental, a Geelong-based consultancy delivering practical field-based environmental, occupational hygiene and spatial services.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "About Us | CTS Environmental", description: "Meet CTS Environmental, a Geelong-based consultancy delivering practical field-based environmental, occupational hygiene and spatial services.", images: ["/og-image.jpg"] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
