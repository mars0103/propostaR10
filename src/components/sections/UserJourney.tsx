"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { n: "01", title: "Impacto Inicial", desc: "O visitante é capturado imediatamente por uma experiência visual única." },
  { n: "02", title: "Descoberta", desc: "A narrativa se desdobra revelando a bola R10 como protagonista." },
  { n: "03", title: "Tecnologia", desc: "Os detalhes técnicos que tornam o produto excepcional são revelados." },
  { n: "04", title: "Performance", desc: "A qualidade e desempenho são demonstrados com precisão visual." },
  { n: "05", title: "Legado", desc: "A conexão emocional com a história de Ronaldinho é construída." },
  { n: "06", title: "Conversão", desc: "O visitante naturalmente deseja possuir e age sobre esse desejo." },
];

export default function UserJourney() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      sectionRef.current?.querySelectorAll(".step-item").forEach((el, i) => {
        gsap.fromTo(el,
          { opacity: 0, y: 32 },
          {
            opacity: 1, y: 0, duration: 0.7, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 86%" },
          }
        );
      });

      // Progress bar
      gsap.fromTo(".journey-progress",
        { scaleX: 0, transformOrigin: "left" },
        {
          scaleX: 1, duration: 1.5, ease: "power2.inOut",
          scrollTrigger: { trigger: ".journey-track", start: "top 75%", end: "bottom 60%", scrub: 1 },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="section-journey" className="bg-sand/40 py-24 md:py-36 px-6 md:px-14">
      <div className="max-w-7xl mx-auto">

        <div className="flex items-center gap-3 mb-12">
          <span className="tag">05 · Jornada do Usuário</span>
        </div>

        <h2 className="font-display text-[7vw] md:text-[4.5vw] leading-none text-ink uppercase mb-16">
          Do clique à<br /><span className="text-yellow" style={{ WebkitTextStroke: "2px #151515" }}>conversão.</span>
        </h2>

        {/* Progress bar */}
        <div className="journey-track relative mb-10">
          <div className="h-0.5 w-full bg-ink/10">
            <div className="journey-progress h-full bg-yellow" />
          </div>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-0">
          {steps.map((s, i) => (
            <div
              key={s.n}
              className="step-item group relative border-r border-ink/10 last:border-r-0 p-5 hover:bg-yellow/10 transition-colors duration-300"
            >
              <div className="font-display text-4xl text-ink/10 group-hover:text-yellow/40 transition-colors duration-300 mb-4 leading-none">
                {s.n}
              </div>
              <div className="w-full h-0.5 bg-ink/10 mb-4 relative overflow-hidden">
                <div className="absolute left-0 top-0 h-full w-0 bg-yellow group-hover:w-full transition-all duration-500" />
              </div>
              <h4 className="font-body font-semibold text-sm text-ink mb-2">{s.title}</h4>
              <p className="font-body text-xs text-ink/40 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
