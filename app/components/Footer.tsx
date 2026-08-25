import Link from "next/link";
import React from "react";
import { Atom } from "lucide-react";

const footerSections = [
  {
    title: "Services",
    links: [
      { label: "Career Assessment", href: "#" },
      { label: "Resume Writing", href: "#" },
      { label: "Interview Preparation", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Ebooks", href: "#" },
      { label: "Worksheets", href: "#" },
      { label: "Templates", href: "#" },
      { label: "External Tools", href: "#" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Developers", href: "#" },
      { label: "Users", href: "#" },
      { label: "Blog", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "#" },
      { label: "Service Terms", href: "#" },
      { label: "Company History", href: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help center", href: "#" },
      { label: "Chat support", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="w-full bg-canvas text-text-main transition-colors border-t border-border-subtle/60">
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-8 lg:px-12 pt-10 sm:pt-12 pb-6 sm:pb-8">
        {/* Main Footer Content */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-8 lg:gap-12 xl:gap-16">
          {/* Brand & Logo Column */}
          <div className="flex-shrink-0">
            <Link
              href="/"
              className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary rounded-lg"
            >
              {/* Atomic Orbits Icon */}
              <div className="relative w-9 h-9 flex-shrink-0 flex items-center justify-center text-[#0c2b3e] group-hover:text-brand-primary transition-colors">
                <Atom size={36} />
              </div>

              {/* Typography */}
              <div className="flex flex-col select-none">
                <span className="font-heading font-bold text-[#0c2b3e] text-sm sm:text-base leading-tight tracking-tight">
                  CAREER COUNSELING
                </span>
                <span className="text-[11px] font-medium text-[#0c2b3e]/70 tracking-wide leading-none mt-0.5">
                  The impossible made possible
                </span>
              </div>
            </Link>
          </div>

          {/* Navigation Links Columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 sm:gap-8 w-full flex-1">
            {footerSections.map((section) => (
              <div
                key={section.title}
                className="flex flex-col space-y-2.5"
              >
                <h3 className="font-heading font-semibold text-text-main text-xs sm:text-sm tracking-wide">
                  {section.title}
                </h3>
                <ul className="flex flex-col space-y-2">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="font-body text-xs sm:text-sm text-text-main/75 hover:text-brand-primary transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border-subtle/80 my-6" />

        {/* Bottom Bar */}
        <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <div className="w-full text-center sm:text-left sm:w-auto">
            <p className="font-body text-xs text-[#0c2b3e]/70">
              © {new Date().getFullYear()} CareerCounsellor. All rights reserved.
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4 text-text-main">
            {/* X (Twitter) */}
            <Link
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary rounded p-1"
              aria-label="Follow us on X"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 24.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </Link>

            {/* Facebook */}
            <Link
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary rounded p-1"
              aria-label="Follow us on Facebook"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path
                  fillRule="evenodd"
                  d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>

            {/* LinkedIn */}
            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary rounded p-1"
              aria-label="Follow us on LinkedIn"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path
                  fillRule="evenodd"
                  d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>

            {/* YouTube */}
            <Link
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary rounded p-1"
              aria-label="Follow us on YouTube"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path
                  fillRule="evenodd"
                  d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
