import React from "react";
import { GOOGLE_PLAY_URL, PRIVACY_POLICY_URL } from "@/lib/game-utils";

export function Footer() {
  return (
    <footer className="bg-[#131A2E] text-slate-300 py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-white/10">
        {/* Brand */}
        <div className="max-w-sm">
          <div className="flex items-center gap-3 mb-3">
            <img
              src="/icons/icon-512.png"
              alt="Kingtile logo"
              width={40}
              height={40}
              className="w-10 h-10 rounded-xl"
            />
            <span className="font-display font-bold text-xl text-white">
              Kingtile
            </span>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            An offline number merge puzzle for Android. Drag equal tiles together,
            charge your Blast, and rescue characters across the kingdom.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-wrap gap-x-5 sm:gap-x-7 gap-y-2.5 text-sm font-semibold">
          <a href="#home" className="hover:text-white transition-colors">
            Home
          </a>
          <a href="#play-demo" className="hover:text-white transition-colors">
            Play Demo
          </a>
          <a href="#features" className="hover:text-white transition-colors">
            Features
          </a>
          <a href="#game-modes" className="hover:text-white transition-colors">
            Game Modes
          </a>
          <a href="#screenshots" className="hover:text-white transition-colors">
            Screenshots
          </a>
          <a href="#faq" className="hover:text-white transition-colors">
            FAQ
          </a>
          <a
            href={GOOGLE_PLAY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            Google Play
          </a>
          <a
            href={PRIVACY_POLICY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Privacy Policy
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 text-center sm:text-left">
        <span>&copy; 2026 Kingtile – Merge Number Puzzle. All rights reserved.</span>
        <span>Slide · Merge · Be King</span>
      </div>
    </footer>
  );
}
