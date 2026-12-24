"use client";

import React, { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { GOOGLE_PLAY_URL } from "@/lib/game-utils";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Play Demo", href: "#play-demo" },
  { label: "Features", href: "#features" },
  { label: "Game Modes", href: "#game-modes" },
  { label: "Screenshots", href: "#screenshots" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transform-gpu transition-[background-color,border-color,box-shadow] duration-200 ${
        scrolled
          ? "bg-[#FFFBF4]/92 shadow-[0_4px_24px_rgba(19,26,46,0.06)] border-amber-100/90"
          : "bg-[#FFFBF4]/75 border-transparent shadow-none"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#home"
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <img
            src="/icons/icon-512.png"
            alt="Kingtile app icon"
            width={40}
            height={40}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl shadow-md group-hover:scale-105 transition-transform"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display font-bold text-lg sm:text-xl text-[#131A2E] tracking-tight">
              Kingtile
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600">
              Merge Puzzle
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1.5"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 rounded-xl text-sm font-semibold text-slate-600 hover:text-[#131A2E] hover:bg-amber-100/60 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={GOOGLE_PLAY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#39C16C] to-[#2BB05D] hover:brightness-105 text-white font-display font-bold text-sm shadow-[0_4px_0_#1E8444] active:translate-y-0.5 transition-all"
          >
            <Download className="w-4 h-4" />
            Download Game
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((o) => !o)}
            className="lg:hidden p-2 rounded-xl bg-white border border-slate-200 text-[#131A2E] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav"
          className="lg:hidden absolute inset-x-0 top-full bg-[#FFFBF4]/98 backdrop-blur-lg border-b border-amber-100 shadow-[0_12px_32px_rgba(19,26,46,0.10)] px-4 sm:px-6 pb-5 pt-2"
        >
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-bold text-[#131A2E] hover:bg-amber-50 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={GOOGLE_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="sm:hidden mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#39C16C] text-white font-display font-bold text-sm shadow-[0_4px_0_#1E8444]"
            >
              <Download className="w-4 h-4" />
              Download on Google Play
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
