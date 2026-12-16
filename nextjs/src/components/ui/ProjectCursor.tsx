"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

type ProjectCursorProps = {
  active: boolean;
  label?: string;
};

export function ProjectCursor({ active, label = "Ver" }: ProjectCursorProps) {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(finePointer && !reduceMotion);
  }, []);

  useEffect(() => {
    if (!enabled || !cursorRef.current) return;

    const cursor = cursorRef.current;
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.35, ease: "power3.out" });

    const onMove = (event: MouseEvent) => {
      xTo(event.clientX);
      yTo(event.clientY);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [enabled]);

  useEffect(() => {
    if (!enabled || !cursorRef.current) return;

    gsap.to(cursorRef.current, {
      scale: active ? 1 : 0.35,
      opacity: active ? 1 : 0,
      duration: active ? 0.35 : 0.25,
      ease: "power3.out",
    });
  }, [active, enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      className={cn(
        "pointer-events-none fixed top-0 left-0 z-[60] flex size-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary/60 bg-surface/85 opacity-0 backdrop-blur-sm mix-blend-normal",
        "shadow-[0_0_0_1px_rgba(183,161,129,0.15)]"
      )}
      aria-hidden="true"
    >
      <span className="font-label text-label-sm uppercase tracking-[0.2em] text-primary">
        {label}
      </span>
    </div>
  );
}
