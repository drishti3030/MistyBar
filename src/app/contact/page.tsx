import type { Metadata } from "next";
import ContactContent from "@/components/ContactContent";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Misty Malabar in Fort Kochi. Find our address on Beach Road, phone, email, and opening hours — Mon to Sun, 7AM to 10PM.",
  keywords: [
    "contact Misty Malabar",
    "Fort Kochi café address",
    "Misty Malabar phone",
    "Kerala café email",
    "Fort Kochi Beach Road café",
    "table booking Kochi",
    "catering Kerala",
    "Misty Malabar location",
  ],
  openGraph: {
    title: "Contact Us | Misty Malabar",
    description:
      "Get in touch with Misty Malabar in Fort Kochi. Find our address, phone, email, and opening hours.",
    url: "https://mistymalabar.com/contact",
    images: [
      {
        url: "/og-contact.jpg",
        width: 1200,
        height: 630,
        alt: "Misty Malabar contact",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Misty Malabar",
    description:
      "Get in touch with Misty Malabar in Fort Kochi. Find our address, phone, email, and opening hours.",
    images: ["/og-contact.jpg"],
  },
};

export default function ContactPage() {
  return <ContactContent />;
}
