"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [["/", "Home"], ["/tracker", "Tracker"], ["/tutor", "Teach it back"], ["/settings/ai", "AI settings"], ["/profiles", "Profiles"]] as const;

export function Nav() {
  const here = usePathname();
  return (
    <nav className="nav" aria-label="Main">
      <div className="in">
        {LINKS.map(([href, text]) => (
          <Link key={href} href={href} aria-current={here === href ? "page" : undefined}>{text}</Link>
        ))}
      </div>
    </nav>
  );
}
