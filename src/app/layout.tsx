import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VedaJyoti Clone - Learn Vedic Sciences",
  description:
    "Structured learning in Vedic astrology, numerology, palmistry, and vastu. Educational use only.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
