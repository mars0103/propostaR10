"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const views = [
  {
    id: 0,
    src: "/images/ball-front.png",
    label: "Frente",
    subtitle: "Assinatura",
    headline: "Assina pelo craque,\ncertificada pelo futebol.",
    body: "A assinatura de Ronaldinho Gaúcho estampada com exclusividade. Cada bola carrega a autenticidade de um dos maiores jogadores da história.",
    hotspots: [
      { x: 55, y: 18, text: "Assinatura Ronaldinho" },
      { x: 38, y: 52, text: "R10-1 Branding" },
      { x: 70, y: 68, text: "Ultra Soft — Certificação" },
    ],
  },
  {
    id: 1,
    src: "/images/ball-side.png",
    label: "Lateral",
    subtitle: "Identidade",
    headline: "R10. Dois caracteres\nque mudam tudo.",
    body: "O escudo da marca R10 e a iconografia do craque em campo. Visual que une herança, estilo e a cultura do futebol de rua brasileiro.",
    hotspots: [
      { x: 50, y: 30, text: "Logo R10" },
      { x: 65, y: 55, text: "Escudo R10 Legacy" },
      { x: 30, y: 62, text: "Painéis Premium" },
    ],
  },
  {
    id: 2,
    src: "/images/ball-back.png",
    label: "Traseira",
    subtitle: "Construção",
    headline: "Engenharia de\nalto nível.",
    body: "Tecnologia V-line de câmara de ar com resposta otimizada. Tamanho oficial 5, homologada para competições de alto rendimento.",
    hotspots: [
      { x: 50, y: 22, text: "Câmara V-Line" },
      { x: 30, y: 50, text: "Costura Reforçada" },
      { x: 60, y: 72, text: "SIZE 5 · Oficial" },
    ],
  },
];

export default function BallGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [hoveredHotspot, setHoveredHotspot] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const isDragging = useRef(false);
  const dragStart = useRef(0);

  const view = views[active];

  const goTo = useCallback((idx: number) => {
    if (!imgRef.current) return;
    gsap.to(imgRef.current, {
      opacity: 0, scale: 0.95, duration: 0.25, ease: "power2.in",
      onComplete: () => {
        setActive(idx);
        setHoveredHotspot(null);
        gsap.fromTo(imgRef.current,
          { opacity: 0, scale: 0.95 },
          { opacity: 1, scale: 1, duration: 0.4, ease: "power3.out" }
        );
      },
    });
  }, []);

  const next = useCallback(() => goTo((active + 1) % views.length), [active, goTo]);
  const prev = useCallback(() => goTo((active - 1 + views.length) % views.length), [active, goTo]);

  // Keyboard nav
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  // Drag / swipe
  const onPointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    dragStart.current = e.clientX;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    isDragging.current = false;
    const diff = e.clientX - dragStart.current;
    if (Math.abs(diff) > 50) diff < 0 ? next() : prev();
  };

  // Mouse parallax on ball image
  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    setMousePos({ x, y });
    if (imgRef.current) {
      gsap.to(imgRef.current, { x, y, duration: 0.6, ease: "power2.out" });
    }
  };
  const onMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
    if (imgRef.current) gsap.to(imgRef.current, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1,0.5)" });
  };

  // Entrance animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      sectionRef.current?.querySelectorAll(".bal-reveal").forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%" } }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="section-ball"
      className="bg-ink py-24 md:py-32 px-6 md:px-14 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">

        {/* Label */}
        <div className="bal-reveal flex items-center justify-between mb-14 flex-wrap gap-4">
          <span className="tag">04 · A Bola</span>
          <span className="font-body text-xs tracking-[0.3em] text-white/20 uppercase">
            Arraste ou use as setas
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">

          {/* Image area */}
          <div
            className="bal-reveal relative select-none"
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            style={{ cursor: "grab" }}
          >
            {/* Large image */}
            <div ref={imgRef} className="relative aspect-square max-w-lg mx-auto">
              <Image
                src={view.src}
                alt={view.label}
                fill
                className="object-contain ball-img"
                draggable={false}
                priority
              />

              {/* Hotspots */}
              {view.hotspots.map((hs, i) => (
                <button
                  key={i}
                  className="absolute z-10 group"
                  style={{ left: `${hs.x}%`, top: `${hs.y}%`, transform: "translate(-50%,-50%)" }}
                  onMouseEnter={() => setHoveredHotspot(i)}
                  onMouseLeave={() => setHoveredHotspot(null)}
                >
                  <div className="relative w-6 h-6 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full bg-yellow/30 animate-ping" />
                    <div className="w-3 h-3 rounded-full bg-yellow border-2 border-ink" />
                  </div>
                  {/* Tooltip */}
                  <div className={`absolute left-8 top-1/2 -translate-y-1/2 whitespace-nowrap bg-yellow text-ink text-xs font-semibold font-body px-3 py-1.5 pointer-events-none transition-all duration-200 ${hoveredHotspot === i ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"}`}>
                    {hs.text}
                  </div>
                </button>
              ))}
            </div>

            {/* Thumbnail strip */}
            <div className="flex items-center justify-center gap-3 mt-8">
              {views.map((v, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`relative w-14 h-14 border-2 transition-all duration-300 overflow-hidden ${active === i ? "border-yellow scale-110" : "border-white/10 hover:border-white/30"}`}
                >
                  <Image src={v.src} alt={v.label} fill className="object-contain p-1" />
                </button>
              ))}
            </div>
          </div>

          {/* Text area */}
          <div className="bal-reveal flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="font-body text-xs tracking-[0.4em] text-yellow uppercase font-semibold">
                {view.subtitle}
              </span>
              <div className="h-px flex-1 bg-white/10" />
              <span className="font-body text-xs text-white/20">
                {active + 1}/{views.length}
              </span>
            </div>

            <h3 className="font-display text-[6vw] md:text-[3.5vw] text-white uppercase leading-tight whitespace-pre-line">
              {view.headline}
            </h3>

            <p className="font-body text-base text-white/50 leading-loose font-light max-w-sm">
              {view.body}
            </p>

            {/* View tabs */}
            <div className="flex items-center gap-0 border border-white/10 self-start mt-2">
              {views.map((v, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`px-5 py-2.5 text-xs tracking-[0.2em] uppercase font-body font-semibold transition-all duration-200 ${active === i ? "bg-yellow text-ink" : "text-white/30 hover:text-white"}`}
                >
                  {v.label}
                </button>
              ))}
            </div>

            {/* Prev / Next */}
            <div className="flex items-center gap-3 mt-4">
              <button
                onClick={prev}
                className="w-12 h-12 border border-white/20 flex items-center justify-center text-white hover:border-yellow hover:text-yellow transition-colors duration-200"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button
                onClick={next}
                className="w-12 h-12 border border-white/20 flex items-center justify-center text-white hover:border-yellow hover:text-yellow transition-colors duration-200"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <span className="font-body text-xs text-white/20 ml-2">
                ← → Teclado também funciona
              </span>
            </div>
          </div>
        </div>

        {/* Bottom beach marquee */}
        <div className="mt-20 overflow-hidden border-t border-white/5 pt-8">
          <div className="marquee-track">
            {Array.from({ length: 2 }).map((_, ri) =>
              ["R10 Legacy", "Ronaldinho", "Ultra Soft", "Experiência Digital", "R10-1", "Bola Oficial", "Performance"].map((word, wi) => (
                <span key={`${ri}-${wi}`} className="font-display text-sm text-white/10 uppercase tracking-[0.4em] mx-8 whitespace-nowrap">
                  {word}
                </span>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
