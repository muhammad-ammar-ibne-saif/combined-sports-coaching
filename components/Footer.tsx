"use client";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

function CSCAtom() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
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

export default function Footer() {
  return (
    <footer className="bg-[#0D1B2A] relative overflow-hidden">
      <div className="relative border-b border-white/8">
        <div className="absolute top-0 left-1/4 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-5 py-20 grid md:grid-cols-2 lg:grid-cols-5 gap-12 relative z-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-teal-500 flex items-center justify-center flex-shrink-0">
                <CSCAtom />
              </div>
              <div>
                <div className="font-display font-bold text-white text-lg leading-tight">
                  Combined Sports Coaching
                </div>
                <div className="font-sans text-teal-400 text-xs uppercase tracking-widest mt-0.5">
                  Football &amp; Multi-Sports
                </div>
              </div>
            </div>
            <p className="font-sans text-white/45 text-sm leading-relaxed mb-8 max-w-sm">
              Building confident, technically excellent young players in
              Runnymede &amp; Surrey Heath. Founded by Sam Coles — where every
              child is seen, coached, and celebrated.
            </p>
            <a
              href="https://www.instagram.com/combinedsportscoaching/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/8 hover:bg-teal-500/20 border border-white/10 hover:border-teal-500/40 text-white/70 hover:text-teal-400 text-sm font-sans px-4 py-2.5 rounded-full transition-all duration-200"
            >
              📷 @combinedsportscoaching
            </a>
          </div>

          {/* Programmes */}
          <div>
            <div className="font-display font-semibold text-white text-sm mb-5 uppercase tracking-wider">
              Programmes
            </div>
            <ul className="flex flex-col gap-3">
              {[
                "Saturday Academy",
                "Girls Go Pro",
                "Complete Keeper",
                "Futsal Fanatics",
                "Holiday Camps",
                "Home Ed PE",
                "Multi-Sports",
              ].map((p) => (
                <li key={p}>
                  <a
                    href="#programmes"
                    className="font-sans text-white/40 hover:text-teal-400 text-sm transition-colors flex items-center gap-1.5 group"
                  >
                    <ArrowRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-teal-400"
                    />
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <div className="font-display font-semibold text-white text-sm mb-5 uppercase tracking-wider">
              Get In Touch
            </div>
            <div className="flex flex-col gap-4">
              <a
                href="tel:07718304886"
                className="flex items-start gap-3 group"
              >
                <Phone
                  size={14}
                  className="text-teal-400 mt-0.5 flex-shrink-0"
                />
                <span className="font-sans text-white/45 group-hover:text-white text-sm transition-colors">
                  07718 304886
                </span>
              </a>
              <a
                href="mailto:Sam@combinedsportscoaching.com"
                className="flex items-start gap-3 group"
              >
                <Mail
                  size={14}
                  className="text-teal-400 mt-0.5 flex-shrink-0"
                />
                <span className="font-sans text-white/45 group-hover:text-white text-sm transition-colors break-all">
                  Sam@combinedsportscoaching.com
                </span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin
                  size={14}
                  className="text-teal-400 mt-0.5 flex-shrink-0"
                />
                <span className="font-sans text-white/45 text-sm">
                  Runnymede &amp; Surrey Heath, England
                </span>
              </div>
            </div>
            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-[#0D1B2A] font-display font-bold text-sm px-5 py-3 rounded-full transition-all duration-200 hover:scale-105"
            >
              Book Free Trial <ArrowRight size={13} />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="font-sans text-white/25 text-xs">
          © {new Date().getFullYear()} Combined Sports Coaching. All rights
          reserved.
        </div>
        {/* <div className="flex gap-6">
          <a
            href="#"
            className="font-sans text-white/25 hover:text-white/50 text-xs transition-colors"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="font-sans text-white/25 hover:text-white/50 text-xs transition-colors"
          >
            Terms &amp; Conditions
          </a>
        </div> */}
      </div>
    </footer>
  );
}
