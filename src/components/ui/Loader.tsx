"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const counter = { val: 0 };
    const tl = gsap.timeline();

    tl.to(counter, {
      val: 100,
      duration: 1.8,
      ease: "power2.inOut",
      onUpdate: () => {
        const v = Math.round(counter.val);
        if (numRef.current) numRef.current.textContent = String(v).padStart(3, "0");
        if (progressRef.current) progressRef.current.style.width = `${v}%`;
      },
    });

    tl.to(overlayRef.current, {
      yPercent: -100,
      duration: 0.8,
      ease: "power4.inOut",
      onComplete,
    }, "+=0.1");

    return () => { tl.kill(); };
  }, [onComplete]);

  return (
    <div ref={overlayRef} className="fixed inset-0 z-[9999] bg-ink flex flex-col items-center justify-center gap-8">
      <h1 className="font-display text-7xl md:text-9xl text-white uppercase tracking-tight">
        R10
      </h1>
      <div className="w-56">
        <div className="flex justify-between mb-2">
          <span className="font-body text-xs text-white/20 tracking-widest uppercase">Carregando</span>
          <span ref={numRef} className="font-body text-xs text-yellow tabular-nums">000</span>
        </div>
        <div className="w-full h-px bg-white/10 overflow-hidden">
          <div ref={progressRef} className="h-full bg-yellow transition-none" style={{ width: "0%" }} />
        </div>
      </div>
    </div>
  );
}
