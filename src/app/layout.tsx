import type { Metadata } from "next";
import "./globals.css";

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
      <body>{children}</body>
    </html>
  );
}
