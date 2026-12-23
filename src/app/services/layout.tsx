import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Environmental Services",
  description:
    "Water, groundwater, air quality, occupational hygiene, drone mapping and contaminated land services from CTS Environmental in Geelong.",
  alternates: { canonical: "/services" },
  openGraph: { url: "/services", title: "Environmental Services | CTS Environmental", description: "Water, groundwater, air quality, occupational hygiene, drone mapping and contaminated land services from CTS Environmental in Geelong.", images: ["/og-image.jpg"] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
