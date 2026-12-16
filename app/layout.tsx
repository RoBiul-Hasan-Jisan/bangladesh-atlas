import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";
import Palette from "@/components/Palette";

export const metadata: Metadata = {
  title: { default: "Bangladesh 64 Districts and Upazila Atlas", template: "%s | Bangladesh Atlas" },
  description: "Explore all 64 districts, 8 divisions, upazilas and unions of Bangladesh with interactive maps.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="aurora" aria-hidden="true"><b /><b /><b /></div>
        <header className="nav">
          <div className="wrap navin">
            <Link href="/" className="brand"><span className="flag" />Bangladesh Atlas</Link>
            <nav>
              <Link href="/">Map</Link>
              <Link href="/game/">🎯 Game</Link>
              <Link href="/rankings/">Rankings</Link>
              <Link href="/compare/">Compare</Link>
              <Link href="/about/">Sources</Link>
              <Palette />
            </nav>
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer className="wrap foot">For education only. Not an official survey map.</footer>
      </body>
    </html>
  );
}
