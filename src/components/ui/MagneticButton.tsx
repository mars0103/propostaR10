"use client";

import { useRef, useCallback } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: "gold" | "outline" | "ghost";
  href?: string;
}

export default function MagneticButton({
  children,
  className,
  onClick,
  variant = "gold",
  href,
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(el, {
      x: x * 0.35,
      y: y * 0.35,
      duration: 0.6,
      ease: "power3.out",
    });
    gsap.to(textRef.current, {
      x: x * 0.15,
      y: y * 0.15,
      duration: 0.6,
      ease: "power3.out",
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    gsap.to(btnRef.current, {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: "elastic.out(1, 0.5)",
    });
    gsap.to(textRef.current, {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: "elastic.out(1, 0.5)",
    });
  }, []);

  const baseClass = cn(
    "magnetic-btn relative overflow-hidden group",
    "px-8 py-4 text-sm tracking-[0.2em] uppercase font-medium",
    "transition-colors duration-300",
    variant === "gold" &&
      "bg-gradient-gold text-black glow-gold hover:shadow-[0_0_40px_rgba(201,168,76,0.5)]",
    variant === "outline" &&
      "border border-gold/60 text-gold hover:border-gold hover:bg-gold/5",
    variant === "ghost" && "text-white/60 hover:text-white",
    className
  );

  const props = {
    ref: btnRef as React.RefObject<any>,
    className: baseClass,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    onClick,
  };

  return (
    <button {...props}>
      <span
        ref={textRef}
        className="relative z-10 flex items-center gap-3"
      >
        {children}
      </span>
      {variant === "gold" && (
        <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      )}
    </button>
  );
}
