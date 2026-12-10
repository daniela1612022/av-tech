"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, [role='button'], input, select, textarea, label, summary";

/**
 * Punto dorado que sigue al puntero y un aro que lo persigue con inercia.
 * Solo se activa con mouse (pointer: fine) y si no se pidió reducir el movimiento.
 */
export function CursorEffect() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced || !dot.current || !ring.current) return;

    const d = dot.current;
    const r = ring.current;
    let x = -100;
    let y = -100;
    let rx = x;
    let ry = y;
    let frame = 0;
    let visible = false;

    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      d.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      frame = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (!visible) {
        rx = x;
        ry = y;
        visible = true;
        document.documentElement.classList.add("cursor-on");
      }
      const target = e.target as Element | null;
      const hover = !!target?.closest?.(INTERACTIVE);
      document.documentElement.classList.toggle("cursor-hover", hover);
    };
    const onLeave = () => {
      visible = false;
      document.documentElement.classList.remove("cursor-on", "cursor-hover");
    };
    const onDown = () => document.documentElement.classList.add("cursor-down");
    const onUp = () => document.documentElement.classList.remove("cursor-down");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.classList.remove("cursor-on", "cursor-hover", "cursor-down");
    };
  }, []);

  return (
    <>
      <div ref={ring} aria-hidden className="cursor-ring">
        <span />
      </div>
      <div ref={dot} aria-hidden className="cursor-dot">
        <span />
      </div>
    </>
  );
}
