"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LockIcon } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Service", href: "#services" },
  { label: "API", href: "#features" },
  { label: "About Us", href: "#story" },
  { label: "Contact Us", href: "#contact" },
  { label: "Blog", href: "#blogs" },
];

/* Figma node 1:12089 — Header 1920x88, padding 28px / 260px, fill white 4%. */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [toggleOn, setToggleOn] = useState(true);
  const [activeHref, setActiveHref] = useState("#home");

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash) setActiveHref(window.location.hash);
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflowY;
    document.body.style.overflowY = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflowY = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const handleLinkClick = (href: string) => {
    setActiveHref(href);
    setMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-black/80 backdrop-blur-md lg:border-b-0 lg:bg-white/[0.04] lg:backdrop-blur">
        <div className="mx-auto flex h-[72px] w-full max-w-[1464px] items-center justify-between px-4 sm:px-6 lg:h-[88px] lg:px-8">
          <Link
            href="#home"
            onClick={() => handleLinkClick("#home")}
            className="font-inter text-xl leading-normal font-extrabold text-white sm:text-2xl"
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

          <div className="flex items-center gap-3 sm:gap-5">
            <Link
              href="#signup"
              className="hidden min-h-6 items-center gap-1.5 text-sm leading-[1.5] font-semibold text-[#f7f2f2] transition-colors hover:text-accent sm:inline-flex"
            >
              <Image src="/images/header/lock.svg" alt="" width={16} height={16} priority />
              Sign Up
            </Link>

            {/* Toggle 62x32: textured track + sun knob (Figma 1:12123) */}
            <button
              type="button"
              onClick={() => setToggleOn((v) => !v)}
              aria-label="Toggle theme"
              aria-pressed={toggleOn}
              className="relative h-8 w-[62px] shrink-0 cursor-pointer overflow-hidden rounded-full bg-[#f7f2f2]"
            >
              <span
                className={cn(
                  "absolute inset-0 -scale-x-100 overflow-hidden transition-opacity duration-300",
                  toggleOn ? "opacity-100" : "opacity-0",
                )}
              >
                <Image
                  src="/images/header/toggle-bg.png"
                  alt=""
                  width={124}
                  height={222}
                  priority
                  sizes="62px"
                  className="absolute top-[-136.3%] left-0 h-[346.67%] w-full max-w-none"
                />
              </span>
              <span
                className={cn(
                  "absolute top-[2px] size-7 transition-[left] duration-300",
                  toggleOn ? "left-8" : "left-[2px]",
                )}
              >
                <Image
                  src="/images/header/toggle-sun.png"
                  alt=""
                  width={47}
                  height={47}
                  priority
                  sizes="47px"
                  className="absolute top-[-17.12%] left-[-34.25%] max-w-none"
                  style={{ width: "168.5%", height: "168.5%" }}
                />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-sidebar"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className={cn(
                "flex size-11 cursor-pointer items-center justify-center rounded-xl border transition-colors lg:hidden",
                menuOpen
                  ? "border-accent bg-primary-black text-accent"
                  : "border-white/15 bg-white/[0.04] text-foreground hover:border-pill-border",
              )}
            >
              <svg
                className="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Simple overlay sidebar (opens over the Hero section without pushing layout down) */}
      <div
        id="mobile-sidebar"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        className={cn(
          "fixed inset-0 z-50 lg:hidden",
          menuOpen ? "pointer-events-auto visible" : "pointer-events-none invisible",
        )}
      >
        {/* Dark blurred backdrop */}
        <div
          onClick={() => setMenuOpen(false)}
          className={cn(
            "absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300",
            menuOpen ? "opacity-100" : "opacity-0",
          )}
        />

        {/* Slide-in sidebar */}
        <aside
          className={cn(
            "relative ml-auto flex h-full w-[min(300px,82vw)] flex-col border-l border-white/10 bg-[#0a0a0a]/95 backdrop-blur-xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            menuOpen ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-white/10 px-5">
            <Link
              href="#home"
              onClick={() => handleLinkClick("#home")}
              className="font-inter text-xl font-extrabold text-white"
            >
              Inforisen
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="flex size-11 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-[#f7f2f2] transition-colors hover:border-pill-border hover:text-accent"
            >
              <svg
                className="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-5" aria-label="Mobile">
            <ul className="space-y-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      onClick={() => handleLinkClick(link.href)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex min-h-11 items-center justify-between rounded-xl px-4 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-primary-black text-accent"
                          : "text-[#d2d2d2] hover:bg-white/[0.05] hover:text-[#f7f2f2]",
                      )}
                    >
                      <span>{link.label}</span>
                      {isActive ? (
                        <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="border-t border-white/10 p-5">
            <Link
              href="#signup"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-white bg-gradient-to-b from-accent to-accent-deep text-sm font-semibold text-[#f7f2f2] shadow-[inset_0_1px_16px_0_#ffeddb] transition-[filter] hover:brightness-110"
            >
              <LockIcon />
              Sign Up
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
