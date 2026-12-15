import type { Metadata, Viewport } from "next";
import {Analytics} from '@vercel/analytics/next';
// import localFont from "next/font/local";
import {
  Geist,
  Geist_Mono,
  Bacasime_Antique,
  Bubblegum_Sans,
  Space_Grotesk,
  Space_Mono,
  Playwrite_CA_Guides,
  Poppins,
  Roboto_Flex,
  Bitcount_Ink,
} from "next/font/google";
import "./globals.css";

// 1. Bitcount Ink is a custom font, load via localFont
const bitcount = Bitcount_Ink({
  variable: "--font-bitcountInk",
  adjustFontFallback: false,
  fallback: ["sans-serif", "system-ui"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const BubblegumSans = Bubblegum_Sans({
  variable: "--font-BubblegumSans",
  subsets: ["latin"],
  weight: ["400"],
});

const BacasimeAntique = Bacasime_Antique({
  variable: "--font-BacasimeAntique",
  subsets: ["latin"],
  weight: ["400"],
});

const spaceText = Space_Grotesk({
  variable: "--font-spaceText",
  subsets: ["latin"],
  weight: ["500"],
});

const spaceMono = Space_Mono({
  variable: "--font-spaceMono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const playCA = Playwrite_CA_Guides({
  variable: "--font-playCA",
  weight: ["400"],
  adjustFontFallback: false,
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"], // Added missing subset
  weight: ["400", "700", "900"],
  adjustFontFallback: false,
});

// 2. Fixed Roboto_Flex: removed discrete weight array, added subsets
const Robot = Roboto_Flex({
  variable: "--font-Robot",
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: false,
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://firestar16aditya99.dpdns.org/"),
   alternates: {
    canonical: "./", // Automatically resolves to website for the root
  },
  title:{
    default: "Aditya Pandey — Code that scales with vision",
    template: "%s | Fire@Aditya_Star", // Automatically formats subpages like "Projects | Your Name"
  }, 
  description: "Your vision, thoughtfully brought online. Full-stack developer building fast, accessible, and modern web applications.",
  keywords: ["Web Developer", "Portfolio", "React", "Next.js", "Aditya Pandey","FirestarAditya","MERN","3D WEBSITE","FREELANCE", // Core Full-Stack & MERN
  "MERN Stack Developer",
  "Full Stack Web Developer",
  "MongoDB Express React Node Developer",
  "Next.js Full Stack Developer",
  "React.js Frontend Developer",
  "Node.js Backend Developer",

  // Client-Intent & Hiring Phrases
  "Hire MERN Stack Developer",
  "Freelance Full Stack Developer",
  "Custom Web Application Development",
  "SaaS MVP Developer",
  "Startup Web App Developer",
  "End-to-End Web Development",

  // Database & Backend Architecture
  "Database Design and Optimization",
  "PostgreSQL and MongoDB Developer",
  "REST API and GraphQL Development",
  "Scalable Backend Architecture",
  "Authentication and Payment Integration",
  "Cloud Deployment and DevOps", "AI Web Application Developer",
  "Full Stack AI Developer",
  "LLM Integration Developer",
  "OpenAI and Gemini API Integration",
  "Custom AI Chatbot Developer",
  "RAG Application Developer",
  "AI SaaS MVP Developer",
  "AI Automation and Workflow Integration",
  "LangChain and Vector Database Developer",

  // Database & Backend Architecture
  "Database Design and Optimization",
  "MongoDB and PostgreSQL Developer",
  "Vector Database Pinecone pgvector",
  "REST API and GraphQL Development",
  "Scalable Backend Architecture",
  "Payment Gateway and Auth Integration",

  // Client-Intent & Hiring Phrases
  "Hire Full Stack AI Developer",
  "Freelance MERN Stack Developer",
  "Custom Web App Development",
  "Startup MVP Development",],
  authors: [{ name: "Aditya Pandey,FireStarAditya", url: "https://firestar16aditya99.dpdns.org/" }],
  creator: "Your Name",
   icons: {
    icon: [
      { url: "/assetsport/3d-web-developer-working.png", sizes: "32x32" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/assetsport/3d-web-developer-working.png",
    apple: [{ url: "/assetsport/biodata.png", sizes: "180x180", type: "image/png" }],
  },
    // Open Graph (LinkedIn, WhatsApp, Discord, Slack)
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://firestar16aditya99.dpdns.org/",
    siteName: "Aditya Pandey",
    title: "FireStarAditya — Portfolio",
    description: "Full-stack developer building fast, accessible, and modern web applications.",
    images: [
      {
        url: "/assetsport/3d-web-developer-working.png", // Resolves using metadataBase
        width: 1200,
        height: 630,
        alt: "FireStarAditya",
      },
    ],
  },

  // Twitter / X Card
  twitter: {
    card: "summary_large_image",
    title: "Your Name — Portfolio",
    description: "Full-stack developer building fast, accessible, and modern web applications.",
    images: ["/assetsport/3d-web-developer-working.png"],
    creator: "@P80195090Aditya",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const fontClasses = [
    geistSans.variable,
    geistMono.variable,
    BacasimeAntique.variable,
    BubblegumSans.variable,
    bitcount.variable,
    spaceMono.variable,
    spaceText.variable,
    playCA.variable,
    poppins.variable,
    Robot.variable,
    "h-full antialiased",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <html lang="en" className={fontClasses} suppressHydrationWarning>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

// https://www.youtube.com/watch?v=rXDCAAkiC-s