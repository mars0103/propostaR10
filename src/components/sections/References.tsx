"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const refs = [
  { brand: "Nike", line: "Narrativa emocional", bg: "#111" },
  { brand: "Apple", line: "Minimalismo de impacto", bg: "#F5F5F0" },
  { brand: "Adidas", line: "Performance estética", bg: "#FFFFFF" },
  { brand: "Porsche", line: "Engenharia como arte", bg: "#1B1B1B" },
  { brand: "Red Bull", line: "Conteúdo cinematográfico", bg: "#CC0000" },
];

export default function References() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      sectionRef.current?.querySelectorAll(".ref-card").forEach((el, i) => {
        gsap.fromTo(el,
          { opacity: 0, scale: 0.96 },
          {
            opacity: 1, scale: 1, duration: 0.7, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%" },
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="section-references" className="bg-white py-24 md:py-36 px-6 md:px-14">
      <div className="max-w-7xl mx-auto">

        <div className="flex items-center gap-3 mb-12">
          <span className="tag">06 · Referências</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <h2 className="font-display text-[7vw] md:text-[4.5vw] leading-none text-ink uppercase">
            Padrão das maiores<br />
            <span className="text-yellow" style={{ WebkitTextStroke: "2px #151515" }}>marcas do mundo.</span>
          </h2>
          <p className="font-body text-lg text-ink/50 font-light leading-loose self-end">
            A experiência será inspirada nos padrões visuais e tecnológicos utilizados
            pelas marcas mais desejadas do planeta.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {refs.map((r) => (
            <div
              key={r.brand}
              className="ref-card group relative aspect-[4/3] md:aspect-square overflow-hidden cursor-default"
              style={{ background: r.bg }}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4">
                <span className={`font-display text-2xl md:text-3xl uppercase transition-transform duration-300 group-hover:scale-110 ${r.bg === "#FFFFFF" || r.bg === "#F5F5F0" ? "text-ink" : "text-white"}`}>
                  {r.brand}
                </span>
              </div>
              {/* Yellow hover overlay */}
              <div className="absolute inset-0 bg-yellow opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="font-body text-xs font-semibold text-ink tracking-[0.2em] uppercase text-center px-4">
                  {r.line}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
