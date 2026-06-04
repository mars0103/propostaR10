"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Vision() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal all .reveal elements
      const items = sectionRef.current?.querySelectorAll(".reveal");
      items?.forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 82%" },
          }
        );
      });

      // Yellow underline width
      gsap.fromTo(".vision-line",
        { scaleX: 0, transformOrigin: "left" },
        {
          scaleX: 1, duration: 1.2, ease: "power4.inOut",
          scrollTrigger: { trigger: ".vision-line", start: "top 85%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="section-vision" className="bg-white py-24 md:py-36 px-6 md:px-14">
      <div className="max-w-7xl mx-auto">

        {/* Label */}
        <div className="reveal flex items-center gap-3 mb-14">
          <span className="tag">01 · A Visão</span>
        </div>

        {/* Big statement */}
        <div className="reveal mb-8">
          <h2 className="font-display text-[8vw] md:text-[5.5vw] leading-none text-ink uppercase">
            Não estamos propondo
          </h2>
          <div className="relative inline-block">
            <h2 className="font-display text-[8vw] md:text-[5.5vw] leading-none text-ink uppercase">
              apenas um site.
            </h2>
            <div className="vision-line absolute bottom-1 left-0 right-0 h-1.5 bg-yellow" />
          </div>
        </div>

        {/* Body text + stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 mt-16">
          <div className="reveal flex flex-col gap-5">
            <p className="text-lg text-ink/60 font-body font-light leading-loose">
              Estamos propondo uma experiência digital capaz de transmitir o legado,
              a tecnologia e a exclusividade da nova bola oficial{" "}
              <strong className="text-ink font-semibold">R10 Legacy.</strong>
            </p>
            <p className="text-lg text-ink/60 font-body font-light leading-loose">
              Inspirada em grandes marcas globais, a experiência será construída
              para gerar <strong className="text-ink font-semibold">impacto, desejo e autoridade.</strong>
            </p>
          </div>

          <div className="reveal grid grid-cols-3 gap-4">
            {[
              { n: "100%", label: "Premium" },
              { n: "3D", label: "Interativo" },
              { n: "∞", label: "Legado" },
            ].map((s) => (
              <div key={s.label} className="flex flex-col gap-2 border-t-2 border-yellow pt-5">
                <span className="font-display text-4xl md:text-5xl text-ink leading-none">{s.n}</span>
                <span className="text-xs tracking-[0.3em] uppercase text-ink/40 font-body">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
