import type { Metadata } from "next";
import AboutContent from "@/components/AboutContent";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Discover the story behind Misty Malabar — a coffee journey born in the misty hills of Wayanad, Kerala, driven by a passion for single-origin coffee.",
  keywords: [
    "Misty Malabar story",
    "Kerala coffee origin",
    "Wayanad coffee estate",
    "Fort Kochi café history",
    "Malabar coffee tradition",
    "single-origin Kerala coffee",
    "about Misty Malabar",
  ],
  openGraph: {
    title: "Our Story | Misty Malabar",
    description:
      "Discover the story behind Misty Malabar — a coffee journey born in the misty hills of Wayanad, Kerala.",
    url: "https://mistymalabar.com/about",
    images: [
      {
        url: "/og-about.jpg",
        width: 1200,
        height: 630,
        alt: "Misty Malabar coffee estate in Wayanad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Story | Misty Malabar",
    description:
      "Discover the story behind Misty Malabar — a coffee journey born in the misty hills of Wayanad, Kerala.",
    images: ["/og-about.jpg"],
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
