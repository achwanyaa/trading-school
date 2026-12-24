import type { Metadata } from "next";
import { Bowlby_One, Figtree } from "next/font/google";
import type { ReactNode } from "react";
import { Nav } from "./nav";
import "./globals.css";

const bowlby = Bowlby_One({ weight: "400", subsets: ["latin"], variable: "--font-bowlby" });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

export const metadata: Metadata = { title: "Forex course for two", robots: { index: false, follow: false } };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${bowlby.variable} ${figtree.variable}`}>
      <body>
        <Nav />
        <main>{children}</main>
      </body>
    </html>
  );
}
