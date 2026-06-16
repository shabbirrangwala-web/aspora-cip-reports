import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aspora CIP Results — Alpaca",
  description: "CIP scenario reports for Alpaca review",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
