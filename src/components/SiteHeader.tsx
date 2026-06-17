"use client";

import Link from "next/link";
import { useState } from "react";
import { navLinks } from "@/data/site";

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="site-header">
      <div className="site-header__inner page-container">
        <Link className="brand-mark" href="/" onClick={closeMenu}>
          Konfed Media
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navLinks.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link className="desktop-cta button button--dark" href="/contact">
          Start a Project
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-controls="mobile-navigation"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          <span className="menu-toggle__label">Menu</span>
          <span className="menu-toggle__lines" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>

      <div
        className="mobile-nav"
        id="mobile-navigation"
        data-open={isMenuOpen}
      >
        <nav className="mobile-nav__inner page-container" aria-label="Mobile navigation">
          {navLinks.map((item) => (
            <Link key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </Link>
          ))}
          <Link className="button button--light" href="/contact" onClick={closeMenu}>
            Start a Project
          </Link>
        </nav>
      </div>
    </header>
  );
}
