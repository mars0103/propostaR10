"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });

      tl.fromTo(tagRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
      );

      if (headlineRef.current) {
        const lines = headlineRef.current.querySelectorAll(".line");
        tl.fromTo(lines,
          { y: "105%", opacity: 0 },
          { y: "0%", opacity: 1, duration: 0.9, stagger: 0.12, ease: "power4.out" },
          "-=0.3"
        );
      }

      tl.fromTo(ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
        "-=0.3"
      );

      // Parallax overlay darkens on scroll
      gsap.to(overlayRef.current, {
        opacity: 0.75,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="hero" className="relative w-full h-screen overflow-hidden bg-ink">

      {/* Video background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/video/ball.mp4" type="video/mp4" />
      </video>

      {/* Gradient overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink/80"
        style={{ opacity: 0.55 }}
      />

      {/* Yellow accent line bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-yellow z-20" />

      {/* Nav */}
      <nav className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-6 md:px-14 py-6">
        <Image src="/images/logo.svg" alt="R10 Legacy" width={120} height={36} className="brightness-0 invert" />
        <button
          onClick={() => document.getElementById("section-investment")?.scrollIntoView({ behavior: "smooth" })}
          className="hidden md:flex items-center gap-2 text-white border border-white/30 hover:border-yellow hover:text-yellow transition-colors duration-300 px-5 py-2.5 text-xs tracking-widest uppercase font-body font-semibold"
        >
          Ver Proposta
        </button>
      </nav>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end px-6 md:px-14 pb-16 md:pb-24">

        <div ref={tagRef} className="mb-6">
          <span className="tag">Proposta Comercial · 2025</span>
        </div>

        <div ref={headlineRef} className="flex flex-col gap-1 overflow-hidden">
          <div className="clip-text">
            <h1 className="line font-display text-[13vw] md:text-[9vw] leading-none text-white uppercase tracking-tight">
              R10 Legacy
            </h1>
          </div>
          <div className="clip-text">
            <p className="line font-body text-base md:text-xl text-white/60 font-light max-w-xl leading-relaxed">
              Uma experiência digital criada para transformar<br className="hidden md:block" />
              um produto em um ícone.
            </p>
          </div>
        </div>

        <div ref={ctaRef} className="mt-10 flex items-center gap-4">
          <button
            className="btn-yellow"
            onClick={() => document.getElementById("section-vision")?.scrollIntoView({ behavior: "smooth" })}
          >
            Explorar proposta
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1v12M1 7l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <span className="text-white/30 text-xs tracking-[0.3em] uppercase hidden md:block">
            Scroll para descobrir
          </span>
        </div>
      </div>
    </section>
  );
}
