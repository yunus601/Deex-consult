"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Atom } from "lucide-react";

import gsap from "gsap";
import React from "react";
import { useGSAP } from "@gsap/react";

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: "HOME", href: "/" },
  { label: "SERVICES", href: "/servicesRoute" },
  { label: "RESOURCES", href: "/resources" },
  { label: "ABOUT US", href: "/about" },
  { label: "CONTACT US", href: "/contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const containerRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { duration: 0.8, ease: "power3.out" },
      });

      tl.from(".logo-brand", { x: -50, opacity: 0 })
        .from(".nav-links > *", { y: -50, opacity: 0, stagger: 0.15 }, "<0.1")
        .from(".cta-btn", { x: 50, opacity: 0 }, "<0.15");
    },
    { scope: containerRef },
  );

  const onHover = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    gsap.to(target, {
      rotate: 360,
      yoyo: true,
      duration: 0.5,
      ease: "power3.out",
    });
  };
  const onLeave = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.currentTarget;
    gsap.to(target, {
      rotate: 0,
      duration: 0.5,
      ease: "power3.out",
    });
  };

  return (
    <header
      ref={containerRef}
      className="w-full bg-canvas border-b border-border-subtle/60 sticky top-0 z-50 transition-colors"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between h-20">
          {/* Logo Brand */}
          <Link
            href="/"
            className="logo-brand flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary rounded-lg"
          >
            {/* Atomic Orbits Icon */}
            <div
              onMouseEnter={onHover}
              onMouseLeave={onLeave}
              className="relative w-12 h-12 flex-shrink-0 flex items-center justify-center text-[#0c2b3e] group-hover:text-brand-primary transition-colors"
            >
              <Atom size={48} />
            </div>

            {/* Typography */}
            <div className="flex flex-col select-none">
              <span className="font-heading font-extrabold text-[#0c2b3e] text-[18px] sm:text-[20px] leading-[1.05] tracking-tight">
                CAREER
              </span>
              <span className="font-heading font-extrabold text-[#0c2b3e] text-[18px] sm:text-[20px] leading-[1.05] tracking-tight">
                COUNSELING
              </span>
              <span className="text-[10px] font-medium text-[#0c2b3e]/80 tracking-wide mt-0.5 leading-none">
                The impossible made possible
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-10 nav-links">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`font-heading font-semibold text-xs lg:text-sm tracking-wider uppercase transition-colors relative py-1 ${
                    isActive
                      ? "text-text-main font-bold border-b-2 border-b-brand-primary pb-0.5"
                      : "text-text-main/90 hover:text-brand-primary"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Action Button */}
          <div className="hidden md:flex items-center cta-btn">
            <Link
              href="/sign-in"
              className="bg-brand-primary hover:bg-brand-primary-hover active:bg-brand-primary-active text-white font-medium text-sm lg:text-base px-6 py-2.5 rounded-btn transition-colors duration-150 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-primary"
            >
              Sign in
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center cta-btn">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 rounded-btn text-text-main hover:bg-brand-accent-subtle focus:outline-none focus:ring-2 focus:ring-brand-primary"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileMenuOpen ? (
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

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border-subtle/80 bg-canvas px-4 pt-3 pb-6 space-y-3 shadow-lg animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-2">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-heading font-semibold text-sm tracking-wider uppercase px-3 py-2 rounded-btn transition-colors ${
                    isActive
                      ? "bg-brand-accent-subtle text-brand-primary font-bold"
                      : "text-text-main hover:bg-brand-accent-subtle/50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="pt-2 border-t border-border-subtle/60">
            <Link
              href="/sign-in"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center bg-brand-primary hover:bg-brand-primary-hover active:bg-brand-primary-active text-white font-medium text-sm py-2.5 rounded-btn transition-colors shadow-sm"
            >
              Sign in
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
