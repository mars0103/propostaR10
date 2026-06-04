"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    n: "01",
    title: "Prototipação Estratégica",
    items: ["Arquitetura da experiência", "Wireframes", "Jornada do usuário", "Protótipo navegável"],
  },
  {
    n: "02",
    title: "Design Premium",
    items: ["Direção de arte exclusiva", "Tratamento visual", "Storytelling visual", "Identidade aplicada"],
  },
  {
    n: "03",
    title: "Front-End Avançado",
    items: ["HTML / CSS / JavaScript", "GSAP & ScrollTrigger", "Animações avançadas", "Performance Premium"],
  },
  {
    n: "04",
    title: "Experiência Interativa",
    items: ["Galeria de produto 360°", "Hotspots animados", "Transições cinematográficas", "Scroll storytelling"],
  },
  {
    n: "05",
    title: "Conteúdo Visual",
    items: ["Imagens criadas com IA", "Ambientações esportivas", "Composições promocionais", "Tratamento editorial"],
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      sectionRef.current?.querySelectorAll(".reveal").forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, y: 32 },
          {
            opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 84%" },
          }
        );
      });

      const cards = sectionRef.current?.querySelectorAll(".svc-card");
      if (cards) {
        gsap.fromTo(cards,
          { opacity: 0, y: 48 },
          {
            opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out",
            scrollTrigger: { trigger: ".svc-grid", start: "top 78%" },
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="section-services" className="bg-white py-24 md:py-36 px-6 md:px-14">
      <div className="max-w-7xl mx-auto">

        <div className="reveal flex items-center gap-3 mb-12">
          <span className="tag">03 · O Que Será Desenvolvido</span>
        </div>

        <h2 className="reveal font-display text-[7vw] md:text-[4.5vw] leading-none text-ink uppercase mb-16">
          Cinco pilares para uma<br />
          experiência <span className="text-yellow" style={{ WebkitTextStroke: "2px #151515" }}>inesquecível.</span>
        </h2>

        <div className="svc-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s) => (
            <div key={s.n} className="svc-card card group cursor-default bg-white">
              {/* Number */}
              <span className="font-display text-7xl text-ink/5 group-hover:text-yellow/20 leading-none transition-colors duration-500 select-none">
                {s.n}
              </span>

              {/* Yellow top border on hover */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-yellow scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <h3 className="font-body font-semibold text-base text-ink mt-4 mb-4 group-hover:text-ink transition-colors">
                {s.title}
              </h3>

              <ul className="flex flex-col gap-2">
                {s.items.map((item, j) => (
                  <li key={j} className="flex items-center gap-2.5 text-sm text-ink/40 group-hover:text-ink/60 transition-colors font-body">
                    <div className="w-1 h-1 rounded-full bg-yellow shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Wide card */}
          <div className="svc-card card col-span-1 md:col-span-2 lg:col-span-2 bg-yellow border-yellow">
            <p className="font-display text-[4vw] md:text-[2.8vw] leading-tight text-ink uppercase">
              Cada detalhe construído<br />para impressionar.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
