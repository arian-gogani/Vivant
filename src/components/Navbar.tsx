"use client";

import Link from "next/link";
import { useState } from "react";
import { LogoMark } from "./LogoMark";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/crisis", label: "The Crisis" },
  { href: "/mission", label: "Our Mission" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/about", label: "About" },
  { href: "/get-involved", label: "Get Involved" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="max-w-6xl mx-auto px-6 lg:px-12 pt-4 pb-2">
        <div className="flex items-center justify-between bg-[#FAFAFA] rounded-2xl px-5 py-2.5 shadow-sm border border-black/[0.05]">
          <Link
            href="/"
            className="flex items-center transition-opacity duration-200 hover:opacity-80"
          >
            <LogoMark width={34} height={34} />
          </Link>
          <div className="flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-text-mid hover:text-text transition-colors duration-200 px-3 py-1.5 rounded-lg text-[13px] font-medium hidden sm:block hover:bg-black/[0.03]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/donate"
              className="ml-2 bg-teal text-white px-4 py-2 rounded-xl text-[13px] font-medium hover:bg-teal-dark transition-all duration-200"
            >
              Donate
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="sm:hidden p-2 -mr-2 rounded-lg hover:bg-black/[0.05] transition-colors"
              aria-label="Toggle menu"
            >
              <svg
                className="w-5 h-5 text-text"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {mobileOpen && (
        <div className="sm:hidden mx-6 mt-2 rounded-2xl bg-[#FAFAFA] shadow-lg border border-black/[0.05] px-5 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-text-mid hover:text-text font-medium text-[15px] py-3 px-2 rounded-lg hover:bg-black/[0.04] transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/donate"
            onClick={() => setMobileOpen(false)}
            className="mt-2 bg-teal text-white px-5 py-3 rounded-xl text-center font-medium hover:bg-teal-dark transition-colors"
          >
            Donate
          </Link>
        </div>
      )}
    </nav>
  );
}
