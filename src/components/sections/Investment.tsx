"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const includes = [
  "Protótipo navegável",
  "Design exclusivo",
  "Front-End Premium",
  "Animações GSAP",
  "Galeria interativa da bola",
  "Imagens criadas com IA",
  "Publicação na Vercel",
  "Suporte pós-entrega",
  "Código-fonte organizado",
  "SEO básico",
];

export default function Investment() {
  const sectionRef = useRef<HTMLElement>(null);
  const valueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      sectionRef.current?.querySelectorAll(".inv-reveal").forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 84%" } }
        );
      });

      // Counter animation
      const counter = { val: 0 };
      gsap.to(counter, {
        val: 14000,
        duration: 1.8,
        ease: "power3.out",
        scrollTrigger: { trigger: valueRef.current, start: "top 80%" },
        onUpdate: () => {
          if (valueRef.current) {
            valueRef.current.textContent =
              "R$ " + Math.floor(counter.val).toLocaleString("pt-BR");
          }
        },
      });

      // List stagger
      gsap.fromTo(".inv-item",
        { opacity: 0, x: -16 },
        {
          opacity: 1, x: 0, duration: 0.5, stagger: 0.07, ease: "power2.out",
          scrollTrigger: { trigger: ".inv-list", start: "top 80%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="section-investment" className="bg-yellow py-24 md:py-36 px-6 md:px-14">
      <div className="max-w-7xl mx-auto">

        <div className="inv-reveal flex items-center gap-3 mb-12">
          <span className="bg-ink text-yellow text-xs font-bold tracking-[0.15em] uppercase px-3 py-1.5 font-body">
            08 · Investimento
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">

          {/* Price */}
          <div className="flex flex-col gap-6">
            <p className="inv-reveal font-body text-sm tracking-[0.3em] uppercase text-ink/50">
              Investimento total
            </p>

            <div
              ref={valueRef}
              className="inv-reveal font-display text-[13vw] md:text-[8vw] leading-none text-ink counter"
            >
              R$ 0
            </div>

            <div className="inv-reveal flex flex-col gap-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-ink flex items-center justify-center shrink-0">
                  <span className="text-yellow font-bold text-xs">1</span>
                </div>
                <p className="font-body text-sm text-ink font-medium">
                  <strong>50% na aprovação</strong> — R$ 7.000
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-ink flex items-center justify-center shrink-0">
                  <span className="text-yellow font-bold text-xs">2</span>
                </div>
                <p className="font-body text-sm text-ink font-medium">
                  <strong>50% na entrega</strong> — R$ 7.000
                </p>
              </div>
              <p className="font-body text-xs text-ink/40 mt-1 pl-8">
                Parcelamento disponível via maquininha com juros da operadora.
              </p>
            </div>

            <div className="inv-reveal flex flex-col gap-3 pt-6 border-t-2 border-ink/20">
              <p className="font-body text-sm text-ink/50 tracking-widest uppercase">Proposta válida por</p>
              <p className="font-display text-3xl text-ink">30 dias</p>
            </div>

            <div className="inv-reveal flex gap-3 mt-4">
              <button className="btn-outline border-ink text-ink hover:bg-ink hover:text-yellow flex-1 md:flex-none justify-center">
                Aprovar Proposta
              </button>
              <button className="btn-outline border-ink text-ink hover:bg-ink hover:text-yellow flex-1 md:flex-none justify-center">
                Agendar Reunião
              </button>
            </div>
          </div>

          {/* Includes */}
          <div className="inv-reveal">
            <p className="font-body text-sm tracking-[0.3em] uppercase text-ink/50 mb-6">
              Incluso na proposta
            </p>
            <ul className="inv-list flex flex-col gap-0">
              {includes.map((item, i) => (
                <li
                  key={i}
                  className="inv-item flex items-center gap-4 py-3.5 border-b border-ink/10 last:border-b-0"
                >
                  <div className="w-5 h-5 bg-ink flex items-center justify-center shrink-0">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M1.5 5L4 7.5L8.5 2.5" stroke="#E6E620" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span className="font-body text-sm text-ink font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
