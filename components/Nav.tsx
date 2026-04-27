"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#F7F5F1] border-b border-[#E5E1DA]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a
            href="#"
            className="font-display text-xl font-normal tracking-tight text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay rounded"
          >
            Nagi Builders
          </a>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-body text-ink/70 hover:text-ink transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay rounded"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop right actions */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:07462173625"
              className="text-sm font-body text-clay border border-clay rounded-full px-4 py-1.5 hover:bg-clay hover:text-white transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
            >
              07462 173625
            </a>
            <a
              href="#contact"
              className="text-sm font-body bg-clay text-white rounded-full px-4 py-1.5 hover:bg-[#b04826] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
            >
              Get a quote
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay rounded"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span
              className={`block w-6 h-0.5 bg-ink transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-ink transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-ink transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile overlay menu */}
      <div
        className={`fixed inset-0 z-40 bg-[#F7F5F1] flex flex-col transition-all duration-300 md:hidden ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex-1 flex flex-col justify-center px-8 gap-8 pt-20">
          <ul className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleNavClick}
                  className="font-display text-3xl text-ink hover:text-clay transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay rounded block"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-4 mt-8">
            <a
              href="tel:07462173625"
              onClick={handleNavClick}
              className="font-body text-center text-clay border border-clay rounded-full px-6 py-3 hover:bg-clay hover:text-white transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
            >
              07462 173625
            </a>
            <a
              href="#contact"
              onClick={handleNavClick}
              className="font-body text-center bg-clay text-white rounded-full px-6 py-3 hover:bg-[#b04826] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
            >
              Get a quote
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
