"use client";
import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Programmes", href: "#programmes" },
  { label: "Holiday Camps", href: "#camps" },
  { label: "Pathway", href: "#pathway" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

function CSCAtom() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="2.5" fill="white" />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.5"
        stroke="white"
        strokeWidth="1.2"
        fill="none"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.5"
        stroke="white"
        strokeWidth="1.2"
        fill="none"
        transform="rotate(60 12 12)"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.5"
        stroke="white"
        strokeWidth="1.2"
        fill="none"
        transform="rotate(120 12 12)"
      />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    // Check on mount too in case page is already scrolled
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // On hero (dark bg) → transparent with white text
  // After hero (light bg) → solid navy with white text
  const isHero = !scrolled;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        isHero
          ? "bg-transparent py-5"
          : "bg-[#0D1B2A] shadow-[0_2px_20px_rgba(13,27,42,0.15)] py-3"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
            <CSCAtom />
          </div>
          <div className="leading-tight">
            <span className="block font-display font-bold text-white text-sm tracking-tight">
              Combined Sports
            </span>
            <span className="block font-sans text-teal-400 text-xs font-semibold tracking-widest uppercase">
              Coaching
            </span>
          </div>
        </a>

        {/* Desktop links — always white text since bg is always dark */}
        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="font-sans text-sm font-normal text-white/80 hover:text-teal-400 transition-colors duration-200 relative group"
            >
              {l.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-teal-400 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:07718304886"
            className="flex items-center gap-2 text-white/55 hover:text-teal-400 transition-colors text-sm"
          >
            <Phone size={13} />
            07718 304886
          </a>
          <a
            href="#contact"
            className="bg-teal-500 hover:bg-teal-600 text-[#0D1B2A] font-display font-bold text-sm px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-105 active:scale-95"
          >
            Book Free Trial
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        } bg-[#0D1B2A]/98 backdrop-blur-md`}
      >
        <div className="px-5 py-6 flex flex-col gap-1">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="font-sans text-base font-normal text-white/80 hover:text-teal-400 transition-colors py-3 border-b border-white/8"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-4 bg-teal-500 text-[#0D1B2A] font-display font-bold text-sm px-6 py-3 rounded-full text-center"
          >
            Book Free Trial
          </a>
        </div>
      </div>
    </nav>
  );
}
