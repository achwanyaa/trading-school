"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const LINKS = [["/", "Home"], ["/tracker", "Tracker"], ["/tutor", "Teach it back"], ["/settings/ai", "AI settings"], ["/profiles", "Profiles"]] as const;

/** `user` is who is learning on this device. */
export function Nav({ user, canSwitch }: { user: string; canSwitch: boolean }) {
  const here = usePathname();
  // After following a link the page can stay scrolled by just enough to hide this menu.
  useEffect(() => { if (scrollY < 120) scrollTo(0, 0); }, [here]);
  return (
    <nav className="nav" aria-label="Main">
      <div className="in">
        {LINKS.map(([href, text]) => (
          <Link key={href} href={href} aria-current={here === href ? "page" : undefined}>{text}</Link>
        ))}
        {canSwitch && <Link className="me" href="/who" aria-current={here === "/who" ? "page" : undefined}>{user} <span>Switch</span></Link>}
      </div>
    </nav>
  );
}
