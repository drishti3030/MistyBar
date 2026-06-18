import type { Metadata } from "next";
import ReservationContent from "@/components/ReservationContent";

export const metadata: Metadata = {
  title: "Reserve a Table",
  description:
    "Book your table at Misty Malabar in Fort Kochi. Reserve online for a memorable dining experience with Kerala's finest coffee and cuisine.",
  keywords: [
    "Misty Malabar reservation",
    "table booking Fort Kochi",
    "Kerala café reservation",
    "book a table Kochi",
    "Misty Malabar booking",
    "restaurant reservation Kerala",
    "café table booking",
  ],
  openGraph: {
    title: "Reserve a Table | Misty Malabar",
    description:
      "Book your table at Misty Malabar in Fort Kochi. Reserve online for a memorable dining experience.",
    url: "https://mistymalabar.com/reservation",
    images: [
      {
        url: "/og-reservation.jpg",
        width: 1200,
        height: 630,
        alt: "Misty Malabar reservation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Reserve a Table | Misty Malabar",
    description:
      "Book your table at Misty Malabar in Fort Kochi. Reserve online today.",
    images: ["/og-reservation.jpg"],
  },
};

export default function ReservationPage() {
  return <ReservationContent />;
}
