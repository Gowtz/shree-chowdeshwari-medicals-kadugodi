import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shree Chowdeshwari Medicals | Trusted Pharmacy in Bengaluru",
  description: "Your trusted partner for health and wellness. Quality medicines, expert care, and reliable service. Get medicines delivered to your doorstep in 30 minutes. 10,000+ products available 24/7.",
  keywords: "pharmacy, medicines, medical store, Bengaluru, healthcare, prescription medicines, OTC medicines, health and wellness, medical supplies",
  authors: [{ name: "Shree Chowdeshwari Medicals" }],
  openGraph: {
    title: "Shree Chowdeshwari Medicals | Trusted Pharmacy",
    description: "Your trusted partner for health and wellness. Quality medicines, expert care, and reliable service.",
    type: "website",
    locale: "en_IN",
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
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body className={`${inter.variable} antialiased`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
