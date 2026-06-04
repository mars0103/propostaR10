"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";

gsap.registerPlugin(ScrollTrigger);

const BallScene = dynamic(() => import("@/components/three/BallScene"), {
  ssr: false,
  loading: () => null,
});

const hotspots = [
  {
    id: 1,
    position: { top: "25%", left: "20%" },
    title: "Tecnologia",
    desc: "Câmaras de ar de alta pressão com resposta otimizada. Tecnologia de ponta para máxima performance.",
  },
  {
    id: 2,
    position: { top: "60%", right: "20%" },
    title: "Acabamento",
    desc: "Superfície em couro sintético premium com costura reforçada. Durabilidade e textura premium.",
  },
  {
    id: 3,
    position: { top: "15%", right: "25%" },
    title: "Construção",
    desc: "32 painéis termobondeados. Forma esférica perfeita para precisão de voo inigualável.",
  },
  {
    id: 4,
    position: { bottom: "25%", left: "25%" },
    title: "Performance",
    desc: "Testada por atletas profissionais. Certificação FIFA Quality Pro para competições oficiais.",
  },
];

export default function BallExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useRef(0);
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=300%",
        pin: true,
        pinSpacing: true,
        onUpdate: (self) => {
          scrollProgress.current = self.progress;
        },
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=300%",
          scrub: 1,
        },
      });

      // Label + title entrance
      tl.fromTo(
        labelRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.3 },
        0
      );

      // Canvas scale & reveal
      tl.fromTo(
        canvasRef.current,
        { opacity: 0, scale: 0.6 },
        { opacity: 1, scale: 1, duration: 0.5, ease: "power4.out" },
        0.1
      );

      // Hotspots appear
      const hotspotEls = sectionRef.current?.querySelectorAll(".hotspot");
      if (hotspotEls) {
        hotspotEls.forEach((el, i) => {
          tl.fromTo(
            el,
            { opacity: 0, scale: 0 },
            { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)" },
            0.5 + i * 0.1
          );
        });
      }

      // Text block
      tl.fromTo(
        textRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.3 },
        0.4
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="section-ball-experience"
      className="relative w-full h-screen flex items-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-obsidian" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_50%_50%,rgba(201,168,76,0.06)_0%,transparent_65%)]" />

      {/* Label */}
      <div ref={labelRef} className="absolute top-12 left-8 md:left-16 flex items-center gap-4 z-20">
        <span className="text-xs tracking-[0.5em] text-gold/70 uppercase">04</span>
        <div className="w-12 h-px bg-gold/40" />
        <span className="text-xs tracking-[0.3em] text-white/30 uppercase">
          Experiência da Bola
        </span>
      </div>

      {/* Ball canvas */}
      <div
        ref={canvasRef}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="w-full h-full max-w-3xl mx-auto relative">
          <BallScene
            mode="experience"
            scrollProgress={scrollProgress}
            showParticles
            showRings
          />

          {/* Hotspots */}
          {hotspots.map((hs) => (
            <button
              key={hs.id}
              className="hotspot absolute z-20 group"
              style={hs.position}
              onClick={() =>
                setActiveHotspot(activeHotspot === hs.id ? null : hs.id)
              }
            >
              {/* Pulse ring */}
              <div className="absolute inset-0 rounded-full bg-gold/20 animate-ping" />
              {/* Dot */}
              <div className="relative w-4 h-4 rounded-full bg-gold border-2 border-black shadow-[0_0_12px_rgba(201,168,76,0.8)] cursor-pointer" />

              {/* Tooltip */}
              <div
                className={`absolute left-6 top-1/2 -translate-y-1/2 w-56 glass-gold p-4 z-30 transition-all duration-300 ${
                  activeHotspot === hs.id
                    ? "opacity-100 translate-x-0 pointer-events-auto"
                    : "opacity-0 translate-x-2 pointer-events-none"
                }`}
              >
                <div className="absolute -left-px top-0 bottom-0 w-px bg-gold/60" />
                <p className="text-xs tracking-[0.3em] text-gold uppercase mb-2">
                  {hs.title}
                </p>
                <p className="text-xs text-white/60 leading-relaxed">{hs.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Text bottom */}
      <div
        ref={textRef}
        className="absolute bottom-12 left-0 right-0 z-20 flex flex-col items-center gap-4 px-6"
      >
        <div className="w-px h-12 bg-gradient-to-b from-gold/40 to-transparent" />
        <p className="text-center text-sm md:text-base text-white/40 max-w-xl leading-relaxed">
          A bola deixa de ser apenas um produto.{" "}
          <span className="text-white/70">
            Ela se torna o centro da experiência.
          </span>
        </p>
        <div className="flex items-center gap-3">
          {hotspots.map((hs) => (
            <button
              key={hs.id}
              onClick={() =>
                setActiveHotspot(activeHotspot === hs.id ? null : hs.id)
              }
              className={`text-xs tracking-[0.3em] uppercase transition-colors duration-200 ${
                activeHotspot === hs.id
                  ? "text-gold"
                  : "text-white/20 hover:text-white/50"
              }`}
            >
              {hs.title}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
