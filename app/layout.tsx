import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Lakadong Gold — Premium Turmeric Distribution",
  description: "The world's highest-curcumin turmeric. Direct B2B sourcing from Meghalaya, India. Wholesale supply for supplement brands, food manufacturers, and wellness companies.",
  keywords: "lakadong turmeric, curcumin wholesale, turmeric b2b, premium turmeric supplier, high curcumin turmeric",
  openGraph: {
    title: "Lakadong Gold — Premium Turmeric Distribution",
    description: "6–9% curcumin. The world's highest potency turmeric, sourced direct from Meghalaya.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
