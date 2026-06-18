import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Misty Malabar – Authentic Kerala Coffee & Café in Fort Kochi",
    template: "%s | Misty Malabar",
  },
  description:
    "Experience Kerala's finest coffee culture at Misty Malabar in Fort Kochi. Single-origin coffee, expert baristas, and cozy café ambience await you.",
  keywords: [
    "Misty Malabar",
    "Kerala coffee",
    "Fort Kochi café",
    "single-origin coffee",
    "Malabar cuisine",
    "Kerala restaurant",
    "coffee shop Kochi",
    "filter coffee",
    "South Indian café",
  ],
  authors: [{ name: "Misty Malabar" }],
  creator: "Misty Malabar",
  publisher: "Misty Malabar",
  metadataBase: new URL("https://mistymalabar.com"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Misty Malabar",
    title: "Misty Malabar – Authentic Kerala Coffee & Café",
    description:
      "Experience Kerala's finest coffee culture at Misty Malabar in Fort Kochi. Single-origin coffee, expert baristas, and cozy café ambience.",
    url: "https://mistymalabar.com",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Misty Malabar Café",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Misty Malabar – Authentic Kerala Coffee & Café",
    description:
      "Experience Kerala's finest coffee culture at Misty Malabar in Fort Kochi — single-origin coffee, expert baristas, cozy vibes.",
    images: ["/og-image.jpg"],
    creator: "@mistymalabar",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable}`}>
      <head>
        {/* ─── Google Analytics Placeholder ─────────────────────
             To enable GA, replace GA_MEASUREMENT_ID below and
             uncomment the script tags.

             ˅˅˅ Paste your Google tag (gtag.js) snippet here ˅˅˅
        {process.env.NODE_ENV === "production" && (
          <>
            <script
              async
              src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', 'G-XXXXXXXXXX');
                `,
              }}
            />
          </>
        )}
             ˆˆˆ End of Google Analytics snippet ˆˆˆ
        */}
      </head>
      <body className={`${lato.className} antialiased`}>
        <Navbar />
        <main className="min-h-screen">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
