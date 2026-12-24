// app/layout.tsx
import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import FloatingButtons from "@/components/FloatingButtons";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// ✅ Fix: metadataBase added to remove the warning
export const metadata: Metadata = {
  metadataBase: new URL("https://wesflooring.com"), 
  title: "We's Flooring Pvt. Ltd.",
  description:
    "Professional industrial flooring solutions including epoxy flooring, PU coatings, waterproofing, and specialized surface treatments for commercial and industrial applications.",
  keywords:
    "industrial flooring, epoxy flooring, PU flooring, waterproofing, floor coatings, commercial flooring, industrial coatings",
  authors: [{ name: "We's Flooring Pvt. Ltd." }],
  creator: "We's Flooring Pvt. Ltd.",
  publisher: "We's Flooring Pvt. Ltd.",
  icons: [{ rel: "icon", url: "/logo.webp" }],

  openGraph: {
    title: "We's Flooring Pvt. Ltd.",
    description:
      "Professional industrial flooring solutions including epoxy flooring, PU coatings, waterproofing, and specialized surface treatments for commercial and industrial applications.",
    url: "https://wesflooring.com",
    siteName: "We's Flooring Pvt. Ltd.",
    images: [
      {
        url: "/logo.webp",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "We's Flooring Pvt. Ltd.",
    description:
      "Professional industrial flooring solutions including epoxy flooring, PU coatings, waterproofing, and specialized surface treatments for commercial and industrial applications.",
    images: ["/logo.webp"],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

// ✅ Final: only ONE default export (RootLayout)
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${inter.variable} antialiased`}
      >
        {children}
        <FloatingButtons />
      </body>
    </html>
  );
}
