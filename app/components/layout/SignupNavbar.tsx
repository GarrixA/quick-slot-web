"use client";

import Link from "next/link";

const navLinks = ["Home", "About", "Products", "Services", "Pricings"];

export default function SignupNavbar() {
  return (
    <header className="sticky top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#f2994a]">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-white">
              <path
                d="M4 7c3-2 9-2 12 0M4 10c3-2 9-2 12 0M4 13c3-2 9-2 12 0"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <p className="text-lg font-semibold tracking-wide text-white">QuickSlot</p>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          {navLinks.map((link) => {
            const href = link === "Home" 
              ? "/" 
              : link === "About" 
                ? "/#about"
                : link === "Services"
                  ? "/#services"
                  : link === "Products"
                    ? "/#products"
                    : `/${link.toLowerCase()}`;
            return (
              <Link
                key={link}
                href={href}
                className={`transition-colors hover:text-[#f2994a] ${
                  link === "Home" ? "text-[#f2994a]" : "text-white"
                }`}
              >
                {link}
                {link === "Home" && (
                  <span className="block h-0.5 w-full bg-[#f2994a] mt-1" />
                )}
              </Link>
            );
          })}
        </nav>
        <Link
          href="/login"
          className="hidden rounded-lg bg-[#f2994a] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#e6890d] md:inline-flex"
        >
          Login
        </Link>
      </div>
    </header>
  );
}

