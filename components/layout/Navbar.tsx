"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import Brand, { pages } from "./Brand";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { SITE_CONSTANTS } from "@/lib/constants";

function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("gla-theme", theme);
  } catch {
    // The current tab can still switch themes when storage is disabled.
  }
}

export default function Navbar() {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const links = pages.map(({ name, href }) => (
    <Link
      key={href}
      href={href}
      onClick={() => menu.current?.close()}
      aria-current={pathname === href || pathname.startsWith(href + "/") ? "page" : undefined}
    >
      {name}
    </Link>
  ));
  return (
    <header className="mast">
      <div className="wrap">
        <Brand />
        <nav aria-label="Main navigation">{links}</nav>
        <div className="mast-actions">
          <button type="button" className="theme-toggle" onClick={toggleTheme} title="Switch theme">
            <span className="moon">
              <span className="sr-only">Switch to dark theme</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z" />
              </svg>
            </span>
            <span className="sun">
              <span className="sr-only">Switch to light theme</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
              </svg>
            </span>
          </button>
          <a
            className="action discord"
            href={SITE_CONSTANTS.DISCORD_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Join Discord <ArrowRightIcon />
          </a>
        </div>
        <button
          className="hamburger"
          aria-label="Open menu"
          aria-haspopup="dialog"
          onClick={() => menu.current?.showModal()}
        >
          <svg viewBox="0 0 30 24" stroke="currentColor" strokeWidth="3">
            <path d="M0 5h30M7 17h23" />
          </svg>
        </button>
        <dialog className="mobile-menu" aria-label="Site menu" ref={menu}>
          <button className="close" aria-label="Close menu" onClick={() => menu.current?.close()}>
            ×
          </button>
          <nav aria-label="Mobile navigation">{links}</nav>
        </dialog>
      </div>
    </header>
  );
}
