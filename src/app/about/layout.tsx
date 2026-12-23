import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet CTS Environmental, a Geelong-based, employee-owned consultancy helping clients across Victoria since 2004.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "About Us | CTS Environmental", description: "Meet CTS Environmental, a Geelong-based, employee-owned consultancy helping clients across Victoria since 2004.", images: ["/og-image.jpg"] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
