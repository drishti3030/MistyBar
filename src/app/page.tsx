import type { Metadata } from "next";
import HomeContent from "@/components/HomeContent";

export const metadata: Metadata = {
  title: "Misty Malabar – Authentic Kerala Coffee & Café in Fort Kochi",
  description:
    "Welcome to Misty Malabar, Fort Kochi's premier coffee destination. Single-origin Kerala coffee, expert baristas, and cozy café ambience await.",
  keywords: [
    "Misty Malabar",
    "Kerala coffee shop",
    "Fort Kochi café",
    "best coffee in Kochi",
    "filter coffee Kerala",
    "Malabar cuisine",
    "cozy café Fort Kochi",
    "single-origin coffee India",
  ],
  openGraph: {
    title: "Misty Malabar – Authentic Kerala Coffee & Café in Fort Kochi",
    description:
      "Welcome to Misty Malabar, Fort Kochi's premier coffee destination. Single-origin Kerala coffee, expert baristas, and cozy café ambience.",
    url: "https://mistymalabar.com",
    images: [
      {
        url: "/og-home.jpg",
        width: 1200,
        height: 630,
        alt: "Misty Malabar Café interior",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Misty Malabar – Authentic Kerala Coffee & Café",
    description:
      "Welcome to Misty Malabar, Fort Kochi's premier coffee destination.",
    images: ["/og-home.jpg"],
  },
};

export default function HomePage() {
  return <HomeContent />;
}
