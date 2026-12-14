"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SITE_LINKS } from "@/data/site";

function InstagramIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isNews = pathname?.startsWith("/news");
  const isAbout = pathname === "/about";

  return (
    <header className="w-full bg-[#0f0f0f] text-white h-[111px] flex items-center relative z-50">
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Left Wordmark */}
        <Link
          href="/"
          className="text-[1.4rem] md:text-[1.6rem] font-light tracking-[0.28em] uppercase text-white hover:opacity-80 transition-opacity"
        >
          GRAIN
        </Link>

        {/* Desktop Right Stacked Nav */}
        <div className="hidden md:flex flex-col items-end justify-center gap-2.5">
          <nav className="flex items-center gap-7" aria-label="Primary navigation">
            <Link
              href="/news"
              className={`text-[0.8rem] tracking-[0.22em] uppercase transition-opacity hover:opacity-70 ${
                isNews ? "font-semibold text-white" : "font-normal text-[#dddcda]"
              }`}
            >
              NEWS
            </Link>
            <Link
              href="/about"
              className={`text-[0.8rem] tracking-[0.22em] uppercase transition-opacity hover:opacity-70 ${
                isAbout ? "font-semibold text-white" : "font-normal text-[#dddcda]"
              }`}
            >
              ABOUT
            </Link>
          </nav>
          <a
            href={SITE_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GRAIN on Instagram"
            className="text-white hover:opacity-70 transition-opacity pr-0.5"
          >
            <InstagramIcon className="w-[18px] h-[18px]" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden p-2 text-white focus:outline-none"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span
              className={`block h-[1.5px] bg-white transition-transform duration-200 ${
                menuOpen ? "rotate-45 translate-y-[7px]" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] bg-white transition-opacity duration-200 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] bg-white transition-transform duration-200 ${
                menuOpen ? "-rotate-45 -translate-y-[7px]" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden absolute top-[111px] left-0 right-0 bg-[#0f0f0f] border-t border-white/10 px-6 py-8 flex flex-col items-center gap-6 z-50">
          <Link
            href="/news"
            onClick={() => setMenuOpen(false)}
            className="text-sm tracking-[0.25em] uppercase text-white"
          >
            NEWS
          </Link>
          <Link
            href="/about"
            onClick={() => setMenuOpen(false)}
            className="text-sm tracking-[0.25em] uppercase text-white"
          >
            ABOUT
          </Link>
          <a
            href={SITE_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GRAIN on Instagram"
            className="text-white pt-1"
          >
            <InstagramIcon className="w-5 h-5" />
          </a>
        </div>
      )}
    </header>
  );
}
