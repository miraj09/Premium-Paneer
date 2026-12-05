import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import { site } from "@/src/data/content";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600", "700", "900"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  description: site.description,
  title: site.title,
  icons: {
    icon: site.logo,
    shortcut: site.logo,
    apple: site.logo,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${fraunces.variable} ${dmSans.variable}`}>{children}</body>
    </html>
  );
}
