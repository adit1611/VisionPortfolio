"use client";

import React, {
  Component,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Globe2Icon } from "lucide-react";
import dynamic from "next/dynamic";
import type { GlobeMarker } from "@/Components/ui/3d-globe";

class GlobeErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full items-center justify-center rounded-2xl border border-neutral-800 bg-neutral-900/60 p-4 text-center text-xs text-neutral-400 sm:text-sm">
          3D Globe preview unavailable on this device.
        </div>
      );
    }
    return this.props.children;
  }
}

const Globe3D = dynamic(
  () => import("@/Components/ui/3d-globe").then((mod) => mod.Globe3D),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center text-xs text-neutral-400 sm:text-sm">
        Loading 3D Globe...
      </div>
    ),
  }
);

const createAvatarDataUri = (initials: string, bg: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">
      <rect width="128" height="128" rx="64" fill="${bg}"/>
      <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="48" font-weight="700">${initials}</text>
    </svg>`
  )}`;

const RAW_LOCATIONS: Omit<GlobeMarker, "size">[] = [
  { label: "Rahul - India (New Delhi)", lat: 28.6139, lng: 77.209, src: createAvatarDataUri("R", "#0284c7") },
  { label: "Sarah - United States (New York)", lat: 40.7128, lng: -74.006, src: createAvatarDataUri("S", "#7c3aed") },
  { label: "James - United Kingdom (London)", lat: 51.5074, lng: -0.1278, src: createAvatarDataUri("J", "#059669") },
  { label: "Kenji - Japan (Tokyo)", lat: 35.6762, lng: 139.6503, src: createAvatarDataUri("K", "#db2777") },
  { label: "Elena - Australia (Sydney)", lat: -33.8688, lng: 151.2093, src: createAvatarDataUri("E", "#ea580c") },
  { label: "Lukas - Germany (Berlin)", lat: 52.52, lng: 13.405, src: createAvatarDataUri("L", "#2563eb") },
  { label: "Chloe - France (Paris)", lat: 48.8566, lng: 2.3522, src: createAvatarDataUri("C", "#9333ea") },
  { label: "Liam - Canada (Toronto)", lat: 43.6532, lng: -79.3832, src: createAvatarDataUri("L", "#dc2626") },
  { label: "Mateo - Brazil (São Paulo)", lat: -23.5505, lng: -46.6333, src: createAvatarDataUri("M", "#16a34a") },
  { label: "Zola - South Africa (Cape Town)", lat: -33.9249, lng: 18.4241, src: createAvatarDataUri("Z", "#d97706") },
  { label: "Min-jun - South Korea (Seoul)", lat: 37.5665, lng: 126.978, src: createAvatarDataUri("M", "#0891b2") },
  { label: "Mei Ling - Singapore", lat: 1.3521, lng: 103.8198, src: createAvatarDataUri("ML", "#e11d48") },
  { label: "Tariq - UAE (Dubai)", lat: 25.2048, lng: 55.2708, src: createAvatarDataUri("T", "#0d9488") },
  { label: "Amina - Kenya (Nairobi)", lat: -1.2921, lng: 36.8219, src: createAvatarDataUri("A", "#4f46e5") },
  { label: "Sofia - Argentina (Buenos Aires)", lat: -34.6037, lng: -58.3816, src: createAvatarDataUri("S", "#0284c7") },
  { label: "Omar - Egypt (Cairo)", lat: 30.0444, lng: 31.2357, src: createAvatarDataUri("O", "#ca8a04") },
  { label: "Valentina - Mexico (Mexico City)", lat: 19.4326, lng: -99.1332, src: createAvatarDataUri("V", "#c026d3") },
  { label: "Freja - Sweden (Stockholm)", lat: 59.3293, lng: 18.0686, src: createAvatarDataUri("F", "#2563eb") },
  { label: "Daan - Netherlands (Amsterdam)", lat: 52.3676, lng: 4.9041, src: createAvatarDataUri("D", "#ea580c") },
  { label: "Noah - Switzerland (Zurich)", lat: 47.3769, lng: 8.5417, src: createAvatarDataUri("N", "#dc2626") },
  { label: "Anong - Thailand (Bangkok)", lat: 13.7563, lng: 100.5018, src: createAvatarDataUri("A", "#7c3aed") },
  { label: "Priya - India (Mumbai)", lat: 19.076, lng: 72.8777, src: createAvatarDataUri("P", "#db2777") },
  { label: "Aarav - India (Bengaluru)", lat: 12.9716, lng: 77.5946, src: createAvatarDataUri("A", "#059669") },
  { label: "Alex - United States (San Francisco)", lat: 37.7749, lng: -122.4194, src: createAvatarDataUri("A", "#4f46e5") },
  { label: "Kiri - New Zealand (Auckland)", lat: -36.8485, lng: 174.7633, src: createAvatarDataUri("K", "#0d9488") },
  { label: "Carlos - Spain (Madrid)", lat: 40.4168, lng: -3.7038, src: createAvatarDataUri("C", "#e11d48") },
  { label: "Riya - India (Patna)", lat: 25.5941, lng: 85.1376, src: createAvatarDataUri("R", "#9333ea") },
  { label: "Ankit - India (Lucknow)", lat: 26.8467, lng: 80.9462, src: createAvatarDataUri("A", "#2563eb") },
];

export default function UserLocationPage() {
  const globeBoxRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 360, height: 340 });

  // Measure the full available canvas area inside the card
  useEffect(() => {
    const el = globeBoxRef.current;
    if (!el) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) {
          setDimensions({
            width: Math.floor(width),
            height: Math.floor(height),
          });
        }
      }
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Maximize globe size inside the full container while preserving a ~10px–20px margin from the edges
 const { globeRadius, markerSize } = useMemo(() => {
  const { width, height } = dimensions;
  const aspectScale = height > 0 ? Math.min(1, width / height) : 1;
  const radius = Number((2.65 * aspectScale).toFixed(2));
  const pinSize = width < 300 ? 0.055 : 0.068;
  return { globeRadius: radius, markerSize: pinSize };
}, [dimensions]);

  const peopleLocations: GlobeMarker[] = useMemo(
    () =>
      RAW_LOCATIONS.map((loc) => ({
        ...loc,
        size: markerSize,
      })),
    [markerSize]
  );

  return (
    // 2. Update the outer <section> and globe wrapper in Userloc.tsx
<section className="flex h-full w-full flex-col items-center justify-between gap-2 px-3 py-4 text-white sm:px-4 sm:py-5">
  {/* Header */}
  <div className="w-full shrink-0">
    <h2 className="text-center text-xl font-bold tracking-tight sm:text-2xl">
      Recent Clients Location
    </h2>
    <p className="mt-0.5 text-center text-xs text-neutral-400 sm:text-sm">
      Click or hover over any pin
    </p>
  </div>

  {/* Globe Container */}
  <div className="my-auto flex w-full flex-1 items-center justify-center">
    <div
      ref={globeBoxRef}
      className="relative aspect-square w-full max-w-70 sm:max-w-75 lg:max-w-74 xl:max-w-80"
    >
      <GlobeErrorBoundary>
        <Globe3D
          markers={peopleLocations}
          config={{
            radius: globeRadius,
            autoRotateSpeed: 0.4,
            enableZoom: false,
            minDistance: 7.5,
            maxDistance: 14,
            showAtmosphere: true,
            atmosphereColor: "#38bdf8",
            atmosphereIntensity: 0.6,
          }}
          onMarkerClick={(marker) => {
            alert(`Clicked: ${marker.label}`);
          }}
          onMarkerHover={(marker) => {
            if (marker) console.log("Hovered:", marker.label);
          }}
        />
      </GlobeErrorBoundary>
    </div>
  </div>

  {/* Bottom Info & CTA */}
  <div className="flex w-full shrink-0 flex-col items-center gap-1 text-justify sm:items-start -mt-5 lg:-mt-10 sm:-mt-1 md:mt-1">
    <h4 className="text-xl italic text-purple-200 sm:text-lg">
      I&apos;m very flexible with time zone communication and location
    </h4>
    <h5 className="text-lg text-left sm:text-left  font-medium text-neutral-200 sm:text-lg">
      I always reply fast <span className="font-bold italic">ASAP</span>
    </h5>
    <p className="text-lg leading-relaxed text-neutral-300">
      Personally, I&apos;m based in Uttar Pradesh, India, and I am always
      open to work remotely worldwide.
    </p>

    <div className="mt-1.5 flex w-full justify-center sm:justify-start">
      <a
        href="#Contact"
        className="flex w-full items-center justify-center gap-2.5 rounded-2xl border border-purple-400/40 bg-purple-950/40 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-950/30 transition-all hover:border-purple-300 hover:bg-purple-900/60 active:scale-95 sm:w-auto"
      >
        <Globe2Icon className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
        <span>Contact Me</span>
      </a>
    </div>
  </div>
</section>
  );
}