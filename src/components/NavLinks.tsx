"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "لوحة التحكم", icon: "◈" },
  { href: "/clients", label: "الزبائن", icon: "◎" },
  { href: "/atelier", label: "الورشة", icon: "▣" },
  { href: "/factures", label: "الفواتير", icon: "☰" },
];

export function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="nav" aria-label="القائمة الرئيسية">
      {NAV.map((item) => {
        const active =
          item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`nav__link ${active ? "is-active" : ""}`}
            onClick={onNavigate}
          >
            <span className="nav__icon" aria-hidden>
              {item.icon}
            </span>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function NavLinksFallback() {
  return (
    <nav className="nav" aria-label="القائمة الرئيسية">
      {NAV.map((item) => (
        <Link key={item.href} href={item.href} className="nav__link">
          <span className="nav__icon" aria-hidden>
            {item.icon}
          </span>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
