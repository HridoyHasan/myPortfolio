"use client";
import { useState } from "react";

const links = [
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#blogs", label: "Blogs" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header id="header">
      <nav className="mx-auto flex max-w-6xl items-center justify-between">
        <a
          href="#home"
          className="text-lg font-bold hover:text-gray-300 sm:text-xl md:text-2xl"
          onClick={() => setOpen(false)}
        >
          Thank you for visiting!
        </a>

        {/* Desktop links */}
        <ul className="hidden gap-6 md:flex lg:gap-9">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="nav-link">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile links */}
      {open && (
        <ul id="mobile-menu" className="mt-3 flex flex-col md:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="nav-link block py-3"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
