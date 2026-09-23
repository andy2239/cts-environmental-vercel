"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin, ExternalLink } from "lucide-react";

/* ============================================================
   Custom-styled Google Map (Maps JavaScript API).
   Requires NEXT_PUBLIC_GOOGLE_MAPS_API_KEY in the environment.
   Falls back to a styled card + directions link if no key.
   ============================================================ */

const ADDRESS = "5-7 Brentwood Way, Waurn Ponds VIC 3216, Australia";
const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS)}`;

// Dark theme to match the site.
const DARK_STYLE = [
  { elementType: "geometry", stylers: [{ color: "#0f1419" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#0f1419" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#9ca3af" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#222a33" }] },
  { featureType: "road", elementType: "labels.text.fill", stylers: [{ color: "#6b7280" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#0b2030" }] },
  { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#13241a" }] },
  { featureType: "poi", elementType: "labels", stylers: [{ visibility: "off" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
];

declare global {
  interface Window {
    google?: any;
    __ctsMapInit?: () => void;
  }
}

function loadScript(key: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.google?.maps) return resolve();
    const existing = document.getElementById("gmaps-sdk");
    if (existing) {
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () => reject(new Error("gmaps load error")));
      return;
    }
    const s = document.createElement("script");
    s.id = "gmaps-sdk";
    s.src = `https://maps.googleapis.com/maps/api/js?key=${key}&libraries=marker&loading=async`;
    s.async = true;
    s.defer = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("gmaps load error"));
    document.head.appendChild(s);
  });
}

export default function GoogleMap() {
  const ref = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  useEffect(() => {
    if (!key) {
      setError("no-key");
      return;
    }
    let cancelled = false;

    loadScript(key)
      .then(() => {
        if (cancelled || !ref.current || !window.google) return;
        const { Map } = window.google.maps;
        const geocoder = new window.google.maps.Geocoder();

        const map = new Map(ref.current, {
          center: { lat: -38.2196, lng: 144.2965 }, // Waurn Ponds approx
          zoom: 15,
          styles: DARK_STYLE,
          disableDefaultUI: true,
          zoomControl: true,
          gestureHandling: "cooperative",
        });

        geocoder.geocode({ address: ADDRESS }, (results: any, status: string) => {
          if (status === "OK" && results?.[0]) {
            const loc = results[0].geometry.location;
            map.setCenter(loc);
            new window.google.maps.Marker({
              position: loc,
              map,
              title: "CTS Environmental",
            });
          }
        });
      })
      .catch(() => !cancelled && setError("load-failed"));

    return () => {
      cancelled = true;
    };
  }, [key]);

  if (error) {
    return (
      <div
        className="glass"
        style={{
          padding: "2rem",
          borderRadius: "10px",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          minHeight: "300px",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <MapPin size={32} color="var(--color-secondary)" />
        <p style={{ color: "var(--text-secondary)", maxWidth: 320 }}>
          5-7 Brentwood Way, Waurn Ponds VIC 3216, Australia
        </p>
        <a href={DIRECTIONS} target="_blank" rel="noopener noreferrer" className="btn-outline">
          Get Directions <ExternalLink size={16} />
        </a>
        {error === "no-key" && (
          <span style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>
            Interactive map loads once a Google Maps API key is configured.
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      style={{
        width: "100%",
        minHeight: "380px",
        height: "100%",
        borderRadius: "10px",
        overflow: "hidden",
        border: "1px solid var(--glass-border)",
      }}
    />
  );
}
