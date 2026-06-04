"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const phases = [
  { n: "01", title: "Briefing e Estratégia", dur: "Semana 1", items: ["Alinhamento", "Referências", "Arquitetura"] },
  { n: "02", title: "Protótipo Navegável", dur: "Semana 2", items: ["Wireframes", "Protótipo", "Aprovação"] },
  { n: "03", title: "Design + Desenvolvimento", dur: "Semanas 3–4", items: ["UI completa", "Animações", "Interações"] },
  { n: "04", title: "Publicação do Site", dur: "Semana 5", items: ["QA", "Deploy Vercel", "Correções se necessário"] },
];

export default function Timeline() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      sectionRef.current?.querySelectorAll(".phase-row").forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, x: -24 },
          {
            opacity: 1, x: 0, duration: 0.7, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%" },
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="section-timeline" className="bg-ink py-24 md:py-36 px-6 md:px-14">
      <div className="max-w-7xl mx-auto">

        <div className="flex items-center gap-3 mb-12">
          <span className="tag">07 · Cronograma</span>
        </div>

        <h2 className="font-display text-[7vw] md:text-[4.5vw] leading-none text-white uppercase mb-16">
          Do briefing ao<br />
          <span className="text-yellow">lançamento.</span>
        </h2>

        <div className="flex flex-col">
          {phases.map((p, i) => (
            <div
              key={p.n}
              className="phase-row group border-t border-white/10 last:border-b last:border-white/10 flex flex-col md:flex-row md:items-center gap-4 md:gap-0 py-6 hover:bg-white/[0.03] transition-colors duration-300 px-0 md:px-2"
            >
              {/* Number */}
              <span className="font-display text-3xl text-white/10 group-hover:text-yellow/40 transition-colors duration-300 w-16 shrink-0">
                {p.n}
              </span>

              {/* Title */}
              <h4 className="font-body font-semibold text-lg text-white group-hover:text-yellow transition-colors duration-300 flex-1">
                {p.title}
              </h4>

              {/* Duration */}
              <span className="font-body text-sm text-white/30 border border-white/10 px-3 py-1 w-fit shrink-0">
                {p.dur}
              </span>

              {/* Deliverables */}
              <div className="flex items-center gap-3 md:w-56 flex-wrap">
                {p.items.map((item, j) => (
                  <span key={j} className="text-xs text-white/30 font-body flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-yellow/50 inline-block" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-6 mt-10 pt-8 border-t border-white/10">
          <span className="font-body text-white/30 text-sm">Prazo total estimado</span>
          <span className="font-display text-4xl text-yellow">5 semanas</span>
        </div>
      </div>
    </section>
  );
}
