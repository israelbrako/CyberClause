"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/laws", label: "Unwrap the Law" },
  { href: "/games", label: "Games" },
  { href: "/outreach", label: "Outreach" },
  { href: "/team", label: "Team" }
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <Link className="brand" href="/">
        <img className="brand-logo" src="/cyberclause-logo.jpeg" alt="CyberClause" />
        <span className="brand-tagline">Digital rights,<br />made clear</span>
      </Link>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        onClick={() => setMenuOpen(open => !open)}
      >
        <span className="menu-icon" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span>{menuOpen ? "Close" : "Menu"}</span>
      </button>
      <nav id="site-navigation" className={`site-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
        {links.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            aria-current={pathname === href ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
