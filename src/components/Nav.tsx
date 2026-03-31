"use client";
import Link from "next/link";
import { useState } from "react";

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-5 py-4 flex items-center justify-between bg-deep/85 backdrop-blur-xl border-b border-[--border-subtle]">
      <Link href="/" className="flex items-center gap-2.5 no-underline">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-[#d4943a] flex items-center justify-center text-deep font-bold text-lg">
          Q
        </div>
        <span className="font-semibold text-lg tracking-tight text-txt-primary">
          QuokaAI
        </span>
      </Link>

      {/* Desktop links */}
      <div className="hidden sm:flex items-center gap-6">
        <Link href="/#services" className="text-sm text-txt-secondary hover:text-txt-primary transition-colors">Services</Link>
        <Link href="/#approach" className="text-sm text-txt-secondary hover:text-txt-primary transition-colors">Approach</Link>
        <Link href="/blog" className="text-sm text-txt-secondary hover:text-txt-primary transition-colors">Blog</Link>
        <Link href="/contact" className="px-4 py-2 bg-accent text-deep font-semibold text-sm rounded-full hover:shadow-lg hover:shadow-accent/25 transition-all">
          Get in touch
        </Link>
      </div>

      {/* Mobile menu button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="sm:hidden text-txt-secondary p-1"
        aria-label="Toggle menu"
      >
        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
          {menuOpen ? (
            <path d="M6 6l12 12M6 18L18 6" />
          ) : (
            <path d="M4 8h16M4 16h16" />
          )}
        </svg>
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 right-0 bg-deep/95 backdrop-blur-xl border-b border-[--border-subtle] p-5 flex flex-col gap-4 sm:hidden">
          <Link href="/#services" onClick={() => setMenuOpen(false)} className="text-sm text-txt-secondary">Services</Link>
          <Link href="/#approach" onClick={() => setMenuOpen(false)} className="text-sm text-txt-secondary">Approach</Link>
          <Link href="/blog" onClick={() => setMenuOpen(false)} className="text-sm text-txt-secondary">Blog</Link>
          <Link href="/contact" onClick={() => setMenuOpen(false)} className="px-4 py-3 bg-accent text-deep font-semibold text-sm rounded-full text-center">
            Get in touch
          </Link>
        </div>
      )}
    </nav>
  );
}
