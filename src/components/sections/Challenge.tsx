"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const questions = [
  "Como apresentar um produto premium de forma memorável?",
  "Como transformar uma bola em um objeto de desejo?",
  "Como criar uma experiência compatível com a força da marca Ronaldinho?",
];

export default function Challenge() {
  const sectionRef = useRef<HTMLElement>(null);
  const qRefs = useRef<HTMLLIElement[]>([]);
  const answerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pin + sequential reveal
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=220%",
        pin: true,
        pinSpacing: true,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=220%",
          scrub: 1,
        },
      });

      qRefs.current.forEach((el, i) => {
        tl.fromTo(el,
          { opacity: 0, x: -30 },
          { opacity: 1, x: 0, duration: 0.4 },
          i * 0.35
        );
        if (i < questions.length - 1) {
          tl.to(el, { opacity: 0.2, duration: 0.15 }, i * 0.35 + 0.35);
        }
      });

      tl.fromTo(answerRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4 },
        questions.length * 0.35
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="section-challenge"
      className="relative w-full h-screen bg-ink flex items-center overflow-hidden"
    >
      {/* Big BG number */}
      <span className="absolute right-8 top-1/2 -translate-y-1/2 font-display text-[25vw] leading-none text-white/[0.03] select-none pointer-events-none">
        02
      </span>

      <div className="w-full px-6 md:px-14 max-w-5xl mx-auto">
        <div className="tag mb-10">02 · O Desafio</div>

        <ul className="flex flex-col gap-8 mb-12">
          {questions.map((q, i) => (
            <li
              key={i}
              ref={(el) => { if (el) qRefs.current[i] = el; }}
              className="flex items-start gap-5"
            >
              <span className="font-body text-yellow/50 text-sm font-semibold mt-1 shrink-0 tabular-nums">
                0{i + 1}
              </span>
              <p className="font-display text-[5vw] md:text-[3.2vw] leading-tight text-white uppercase">
                {q}
              </p>
            </li>
          ))}
        </ul>

        <div
          ref={answerRef}
          className="border-l-4 border-yellow pl-6 py-1"
        >
          <p className="font-body text-lg md:text-2xl text-white/70 font-light leading-relaxed">
            A resposta está na combinação entre{" "}
            <span className="text-yellow font-semibold">design, narrativa e tecnologia.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
