"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const nav = [
  { label: "Visão", id: "section-vision" },
  { label: "Serviços", id: "section-services" },
  { label: "Bola", id: "section-ball" },
  { label: "Jornada", id: "section-journey" },
  { label: "Investimento", id: "section-investment" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    nav.forEach(({ id }) => {
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: "top center",
        end: "bottom center",
        onEnter: () => setActive(id),
        onEnterBack: () => setActive(id),
      });
    });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${scrolled ? "bg-white/95 backdrop-blur-sm border-b border-ink/10" : ""}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-14 flex items-center justify-between h-14 md:h-16">
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <Image
            src="/images/logo.svg"
            alt="R10"
            width={90}
            height={28}
            className={`transition-all duration-300 ${scrolled ? "" : "brightness-0 invert"}`}
          />
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-7">
          {nav.map(({ label, id }) => (
            <button
              key={id}
              onClick={() => go(id)}
              className={`font-body text-xs tracking-[0.25em] uppercase font-semibold transition-colors duration-200 ${
                active === id
                  ? "text-yellow bg-ink px-2 py-1"
                  : scrolled
                  ? "text-ink/40 hover:text-ink"
                  : "text-white/50 hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* CTA desktop */}
        <button
          onClick={() => go("section-investment")}
          className={`hidden md:block font-body text-xs tracking-[0.2em] uppercase font-bold px-4 py-2 transition-all duration-200 ${
            scrolled
              ? "bg-ink text-yellow hover:bg-yellow hover:text-ink"
              : "bg-yellow text-ink hover:bg-white"
          }`}
        >
          Ver Investimento
        </button>

        {/* Mobile menu button */}
        <button
          className={`md:hidden w-8 h-8 flex flex-col justify-center gap-1.5 ${scrolled ? "" : "invert"}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`w-full h-0.5 bg-ink transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`w-2/3 h-0.5 bg-ink transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`w-full h-0.5 bg-ink transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-ink/10 px-6 py-4 flex flex-col gap-3">
          {nav.map(({ label, id }) => (
            <button key={id} onClick={() => go(id)} className="font-body text-sm text-ink font-semibold text-left py-2 border-b border-ink/5">
              {label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
