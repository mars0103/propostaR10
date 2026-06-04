"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Finale() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      sectionRef.current?.querySelectorAll(".fin-reveal").forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, y: 32 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%" } }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="section-finale" className="bg-ink py-24 md:py-36 px-6 md:px-14 relative overflow-hidden">

      {/* Large BG ball image */}
      <div className="absolute right-0 bottom-0 w-1/2 md:w-2/5 opacity-10 pointer-events-none select-none">
        <Image src="/images/ball-front.png" alt="" width={600} height={600} className="object-contain w-full h-full" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">

        <div className="fin-reveal mb-8">
          <Image src="/images/logo.svg" alt="R10 Legacy" width={140} height={42} className="brightness-0 invert" />
        </div>

        <h2 className="fin-reveal font-display text-[9vw] md:text-[6vw] leading-none text-white uppercase mb-6 max-w-3xl">
          A R10 Legacy merece uma experiência à altura do{" "}
          <span className="text-yellow">seu nome.</span>
        </h2>

        <p className="fin-reveal font-body text-lg text-white/40 font-light max-w-lg mb-12 leading-loose">
          Vamos construir algo{" "}
          <span className="text-white">memorável.</span>
        </p>

        <div className="fin-reveal flex flex-col sm:flex-row gap-4">
          <button className="btn-yellow text-sm">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1.5 7l3.5 3.5 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Aprovar Proposta
          </button>
          <button className="btn-outline border-white/30 text-white hover:bg-white hover:text-ink text-sm">
            Agendar Reunião
          </button>
        </div>

        <div className="fin-reveal mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <span className="font-body text-xs text-white/20 tracking-[0.3em] uppercase">
            R10 Legacy Experience · Proposta 2025
          </span>
          <span className="font-body text-xs text-white/20">
            Desenvolvido com excelência e dedicação à marca.
          </span>
        </div>
      </div>
    </section>
  );
}
