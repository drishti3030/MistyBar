import type { Metadata } from "next";
import GalleryContent from "@/components/GalleryContent";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse the Misty Malabar gallery — photos of our cozy café ambience, expertly brewed coffee, and delicious food at our Fort Kochi location.",
  keywords: [
    "Misty Malabar gallery",
    "Fort Kochi café photos",
    "Kerala coffee shop images",
    "café ambience Kochi",
    "coffee art gallery",
    "Misty Malabar interior",
    "Kerala café pictures",
  ],
  openGraph: {
    title: "Gallery | Misty Malabar",
    description:
      "Browse photos of Misty Malabar's cozy café ambience, expertly brewed coffee, and delicious food.",
    url: "https://mistymalabar.com/gallery",
    images: [
      {
        url: "/og-gallery.jpg",
        width: 1200,
        height: 630,
        alt: "Misty Malabar café gallery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gallery | Misty Malabar",
    description:
      "Browse photos of Misty Malabar's cozy café ambience and delicious coffee.",
    images: ["/og-gallery.jpg"],
  },
};

export default function GalleryPage() {
  return <GalleryContent />;
}
