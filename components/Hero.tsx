"use client";
import { ArrowRight, MapPin, Star, Users, Trophy } from "lucide-react";

const stats = [
  { value: "4–13", label: "Ages served", icon: Users },
  { value: "10+", label: "Programmes", icon: Trophy },
  { value: "5★", label: "Parent rated", icon: Star },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#0D1B2A] overflow-hidden flex flex-col justify-center clip-hero">
      {/* Dot grid pattern */}
      <div className="absolute inset-0 grass-pattern opacity-60" />

      {/* Teal orbs */}
      <div className="absolute top-1/4 right-[8%] w-64 h-64 rounded-full bg-teal-500/10 blur-3xl animate-float pointer-events-none" />
      <div
        className="absolute bottom-1/3 left-[5%] w-80 h-80 rounded-full bg-teal-500/8 blur-3xl animate-float pointer-events-none"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="absolute top-[10%] left-[30%] w-48 h-48 rounded-full bg-teal-600/10 blur-2xl animate-float pointer-events-none"
        style={{ animationDelay: "1s" }}
      />

      {/* Spinning rings */}
      <div className="absolute right-[-60px] top-1/2 -translate-y-1/2 w-[440px] h-[440px] opacity-10 pointer-events-none">
        <div className="w-full h-full rounded-full border-2 border-teal-400 animate-spin-slow" />
        <div className="absolute inset-8 rounded-full border border-teal-400/50" />
        <div className="absolute inset-16 rounded-full border border-teal-400/30" />
      </div>

      {/* Ghost text */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none select-none">
        <span className="font-bebas text-[clamp(120px,22vw,280px)] text-white/[0.025] leading-none tracking-widest">
          CSC
        </span>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 pt-28 pb-20 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left column */}
        <div>
          {/* Location pill */}
          <div className="inline-flex items-center gap-2 bg-teal-500/15 border border-teal-500/30 text-teal-400 text-sm font-medium px-4 py-2 rounded-full mb-8">
            <MapPin size={13} />
            Runnymede &amp; Surrey Heath, England
          </div>

          {/* Headline */}
          <h1
            className="font-display font-extrabold text-white leading-none mb-6"
            style={{ fontSize: "clamp(48px,7vw,88px)" }}
          >
            <span className="block">Where</span>
            <span className="block text-teal-400">Champions</span>
            <span className="block">Begin</span>
          </h1>

          {/* Sub */}
          <p
            className="font-sans text-white/60 leading-relaxed max-w-md mb-10"
            style={{ fontSize: "clamp(15px,1.8vw,18px)" }}
          >
            Football &amp; multi-sports coaching for ages 4–13. Founded by Sam
            Coles — building confident, technically excellent young players
            across Surrey.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 mb-14">
            <a
              href="#contact"
              className="group flex items-center gap-3 bg-teal-500 hover:bg-teal-600 text-[#0D1B2A] font-display font-bold text-base px-7 py-4 rounded-full transition-all duration-200 hover:scale-105 active:scale-95"
              style={{ boxShadow: "0 0 40px rgba(26,188,176,0.3)" }}
            >
              Book Free Trial
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>
            <a
              href="#programmes"
              className="flex items-center gap-3 bg-white/8 hover:bg-white/12 border border-white/15 text-white font-sans font-medium text-base px-7 py-4 rounded-full transition-all duration-200"
            >
              View Programmes
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-8">
            {stats.map(({ value, label }) => (
              <div key={label} className="flex flex-col gap-1">
                <span className="font-display font-bold text-teal-400 text-2xl">
                  {value}
                </span>
                <span className="font-sans text-white/45 text-xs uppercase tracking-wide">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right column — info card */}
        <div className="relative hidden lg:block">
          <div className="bg-[#1A2B3C]/80 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover-lift cursor-default">
            <div className="inline-flex items-center gap-2 bg-teal-500/20 border border-teal-500/30 text-teal-400 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 uppercase tracking-wider">
              ✦ Multiple Programmes
            </div>
            <div className="flex flex-wrap gap-2 mb-8">
              {[
                "Saturday Academy",
                "Girls Go Pro",
                "Holiday Camps",
                "Goalkeeper Academy",
                "Futsal Fanatics",
                "Home Ed PE",
                "1:1 Coaching",
                "Team Sessions",
              ].map((prog) => (
                <span
                  key={prog}
                  className="bg-white/8 text-white/80 text-xs font-sans px-3 py-1.5 rounded-full border border-white/10"
                >
                  {prog}
                </span>
              ))}
            </div>
            {/* Coach card */}
            <div className="bg-teal-500/15 border border-teal-500/25 rounded-2xl p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-teal-500 flex items-center justify-center flex-shrink-0">
                <span className="font-display font-bold text-[#0D1B2A] text-lg">
                  S
                </span>
              </div>
              <div>
                <div className="font-display font-semibold text-white text-base">
                  Sam Coles
                </div>
                <div className="font-sans text-white/55 text-xs">
                  Founder &amp; Head Coach · UEFA Qualified
                </div>
              </div>
              <div className="ml-auto">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={12}
                      className="fill-teal-400 text-teal-400"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Floating badges */}
          <div
            className="absolute -top-5 -right-5 bg-teal-500 text-[#0D1B2A] font-display font-bold text-sm px-5 py-3 rounded-2xl animate-float"
            style={{ boxShadow: "0 8px 30px rgba(26,188,176,0.4)" }}
          >
            First session FREE
          </div>
          <div className="absolute -bottom-4 -left-4 bg-[#1A2B3C] border border-white/10 text-white font-sans text-xs px-4 py-3 rounded-xl flex items-center gap-2 shadow-xl">
            <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
            Enrolling now for 2026
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="font-sans text-white text-xs uppercase tracking-widest">
          Scroll
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  );
}
