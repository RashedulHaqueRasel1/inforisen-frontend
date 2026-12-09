import type { Metadata } from "next";
import { Inter, Geist, Geist_Mono, Poetsen_One } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const poetsenOne = Poetsen_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-poetsen-one",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Inforisen — World's Best and Cheapest SMM Panel",
  description:
    "Inforisen SMM Panel — affordable social media marketing services across 12+ platforms, starting at $0.01. Built as the Frontend Developer Intern task for Inforisen.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${geist.variable} ${geistMono.variable} ${poetsenOne.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
