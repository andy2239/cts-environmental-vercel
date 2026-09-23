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

export const metadata: Metadata = {
  title: "CTS Environmental | Air, Water & Soil Consultants | 24/7",
  description:
    "CTS Environmental Pty. Ltd. — Geelong-based environmental consultancy providing air quality monitoring, water testing, soil remediation, and OH&S services across Victoria. 30+ years, 1000+ projects. Available 24/7.",
  keywords: [
    "environmental consulting",
    "air quality monitoring",
    "water testing",
    "soil remediation",
    "Geelong",
    "Victoria",
    "CTS Environmental",
    "environmental compliance",
    "contaminated land assessment",
    "bathymetric mapping",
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
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
