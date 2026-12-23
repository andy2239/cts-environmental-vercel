import type { Metadata } from "next";
import { Inter, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Script from "next/script";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const SITE_URL = "https://www.ctsenvironmental.com.au";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "CTS Environmental | Environmental Consultants, Geelong & Victoria",
    template: "%s | CTS Environmental",
  },
  description:
    "Geelong-based, employee-owned environmental consultants. Air, water and soil monitoring, contaminated land, groundwater, drone survey and occupational hygiene across Victoria since 2004.",
  keywords: [
    "environmental consulting",
    "air quality monitoring",
    "water testing",
    "soil remediation",
    "Geelong",
    "Victoria",
    "Australia",
    "New Zealand",
    "CTS Environmental",
    "environmental compliance",
    "contaminated land assessment",
    "bathymetric mapping",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: SITE_URL,
    siteName: "CTS Environmental",
    title: "CTS Environmental | Environmental Consultants, Geelong & Victoria",
    description:
      "Geelong-based environmental consultancy for air, water, soil and occupational hygiene. Field monitoring, investigation and compliance reporting.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "CTS Environmental — Air, Water, Soil" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CTS Environmental | Environmental Consultants, Geelong & Victoria",
    description:
      "Geelong-based environmental consultancy for air, water, soil and occupational hygiene.",
    images: ["/og-image.jpg"],
  },
};

/* Business details for Google (LocalBusiness structured data).
   Keep these in sync with the contact details shown on the site. */
const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "CTS Environmental Pty. Ltd.",
  url: SITE_URL,
  logo: `${SITE_URL}/logo-full.png`,
  image: `${SITE_URL}/og-image.jpg`,
  telephone: "1300 085 028",
  taxID: "28 020 658 282",
  email: "sales@ctsenvironmental.com.au",
  address: {
    "@type": "PostalAddress",
    streetAddress: "5–7 Brentwood Way",
    addressLocality: "Waurn Ponds",
    addressRegion: "VIC",
    postalCode: "3216",
    addressCountry: "AU",
  },
  areaServed: [
    { "@type": "Country", name: "Australia" },
    { "@type": "Country", name: "New Zealand" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <head>
        <Script id="remove-bis-attributes" strategy="beforeInteractive">
          {`
            (function() {
              if (typeof window === 'undefined' || !window.MutationObserver) return;
              const removeAttr = (el) => {
                if (el && el.nodeType === 1) {
                  if (el.hasAttribute('bis_skin_checked')) el.removeAttribute('bis_skin_checked');
                  if (el.hasAttribute('bis_register')) el.removeAttribute('bis_register');
                  const children = el.querySelectorAll('[bis_skin_checked], [bis_register]');
                  for (let i = 0; i < children.length; i++) {
                    children[i].removeAttribute('bis_skin_checked');
                    children[i].removeAttribute('bis_register');
                  }
                }
              };
              const observer = new MutationObserver((mutations) => {
                for (let i = 0; i < mutations.length; i++) {
                  const mutation = mutations[i];
                  if (mutation.type === 'attributes') {
                    if (mutation.attributeName === 'bis_skin_checked' || mutation.attributeName === 'bis_register') {
                      mutation.target.removeAttribute(mutation.attributeName);
                    }
                  } else if (mutation.type === 'childList') {
                    for (let j = 0; j < mutation.addedNodes.length; j++) {
                      removeAttr(mutation.addedNodes[j]);
                    }
                  }
                }
              });
              observer.observe(document.documentElement, {
                attributes: true,
                childList: true,
                subtree: true,
                attributeFilter: ['bis_skin_checked', 'bis_register']
              });
              document.addEventListener('DOMContentLoaded', () => {
                removeAttr(document.documentElement);
              });
            })();
          `}
        </Script>
      </head>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
