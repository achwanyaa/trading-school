import type { Metadata } from "next";
import { connection } from "next/server";
import { Bowlby_One, Figtree } from "next/font/google";
import type { ReactNode } from "react";
import { usersFrom } from "@/lib/lesson/rooms";
import { signedIn } from "@/server/auth";
import { userNow } from "@/server/user";
import { Nav } from "./nav";
import "./globals.css";

const bowlby = Bowlby_One({ weight: "400", subsets: ["latin"], variable: "--font-bowlby" });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

export const metadata: Metadata = { title: "Forex course", robots: { index: false, follow: false } };

export default async function Layout({ children }: { children: ReactNode }) {
  // Every page depends on who is signed in, so none can be made ahead of time.
  await connection();
  // If the database is down, the page below explains it. The menu just stays hidden.
  const learners = await signedIn().catch(() => null);
  // Until somebody is picked there is nowhere else to go, so the menu waits too.
  const user = learners && (await userNow(learners));
  return (
    <html lang="en" className={`${bowlby.variable} ${figtree.variable}`}>
      <body>
        {user && <Nav user={user.name} canSwitch={usersFrom(learners!).length > 1} />}
        <main>{children}</main>
      </body>
    </html>
  );
}
