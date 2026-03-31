import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "QuokaAI | AI Testing & Quality Intelligence",
  description: "AI testing consultancy for teams building, deploying and evaluating LLM-powered systems. Metamorphic testing, RLHF calibration, hallucination detection.",
  openGraph: {
    title: "QuokaAI | AI Testing & Quality Intelligence",
    description: "Teaching AI what good testing looks like.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans">
        <Nav />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
