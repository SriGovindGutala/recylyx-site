// src/app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Recylyx – A Plastic-Free, Biodegradable Marketplace",
  description:
    "Discover Recylyx, the eco-conscious global marketplace for plastic-free and biodegradable products.",
  keywords: [
    "plastic-free",
    "biodegradable",
    "eco products",
    "sustainable",
    "Recylyx",
  ],
  openGraph: {
    title: "Recylyx – Eco Marketplace",
    description: "Shop the world’s most sustainable brands, all in one place.",
    url: "https://www.recylyx.com",
    siteName: "Recylyx",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Recylyx – Sustainable Marketplace",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Recylyx – Eco Marketplace",
    description: "Shop the world’s most sustainable brands, all in one place.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
