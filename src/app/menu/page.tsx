import type { Metadata } from "next";
import MenuContent from "@/components/MenuContent";

export const metadata: Metadata = {
  title: "Our Menu",
  description:
    "Explore the Misty Malabar menu — filter coffee, masala chai, cappuccino, cold coffee, and authentic Kerala snacks like chicken cutlet and banana fritters.",
  keywords: [
    "Misty Malabar menu",
    "Kerala coffee menu",
    "Fort Kochi café menu",
    "filter coffee price",
    "masala chai",
    "Kerala snacks",
    "Malabar parotta",
    "cappuccino Fort Kochi",
    "best coffee Kochi menu",
  ],
  openGraph: {
    title: "Our Menu | Misty Malabar",
    description:
      "Explore the Misty Malabar menu featuring filter coffee, masala chai, cappuccino, cold coffee, and authentic Kerala snacks.",
    url: "https://mistymalabar.com/menu",
    images: [
      {
        url: "/og-menu.jpg",
        width: 1200,
        height: 630,
        alt: "Misty Malabar menu items",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Menu | Misty Malabar",
    description:
      "Explore the Misty Malabar menu featuring filter coffee, cappuccino, and authentic Kerala snacks.",
    images: ["/og-menu.jpg"],
  },
};

export default function MenuPage() {
  return <MenuContent />;
}
