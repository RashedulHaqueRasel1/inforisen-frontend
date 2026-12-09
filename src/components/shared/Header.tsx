"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Service", href: "#services" },
  { label: "API", href: "#features" },
  { label: "About Us", href: "#story" },
  { label: "Contact Us", href: "#contact" },
  { label: "Blog", href: "#blogs" },
];

function LockIcon() {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sunOn, setSunOn] = useState(true);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/[0.04] backdrop-blur">
      <div className="mx-auto flex h-[88px] w-full max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="#home"
          className="font-inter text-2xl leading-none font-extrabold text-white"
        >
          Inforisen
        </Link>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm leading-[1.5] font-normal text-[#f7f2f2] transition-colors hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Button variant="outline" size="sm" className="hidden sm:inline-flex">
            <LockIcon />
            Sign Up
          </Button>
          {/* Orange pill toggle (theme switch in the design) */}
          <button
            type="button"
            onClick={() => setSunOn((v) => !v)}
            aria-label={sunOn ? "Switch to dark accent" : "Switch to light accent"}
            aria-pressed={sunOn}
            className={cn(
              "flex h-9 w-14 cursor-pointer items-center rounded-full border px-1 transition-colors",
              sunOn
                ? "justify-end border-transparent bg-gradient-to-r from-accent-light to-accent-deep"
                : "justify-start border-border bg-card",
            )}
          >
            <span
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-full transition-colors",
                sunOn ? "bg-white text-accent" : "bg-border text-muted",
              )}
            >
              <SunIcon />
            </span>
          </button>
          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-border text-foreground lg:hidden"
          >
            <span aria-hidden="true" className="text-xl leading-none">
              {menuOpen ? "✕" : "☰"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile nav panel */}
      {menuOpen ? (
        <nav
          className="border-t border-border bg-background px-4 py-4 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-card hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Button variant="outline" size="sm" className="w-full sm:hidden">
                <LockIcon />
                Sign Up
              </Button>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
