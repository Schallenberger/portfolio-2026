"use client";

import { useEffect, useRef } from "react";

export function HeroArc() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    const size = canvas.clientWidth;
    canvas.width = size * dpr;
    canvas.height = size * dpr;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;

    for (let r = 30; r < size / 2; r += 12) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, Math.PI * 0.75, Math.PI * 2.0);
      ctx.strokeStyle = `rgba(224,224,224,${0.04 + (r / size) * 0.12})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    for (let a = 0; a < Math.PI * 2; a += Math.PI / 16) {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      const len = size / 2;
      ctx.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len);
      ctx.strokeStyle = "rgba(224,224,224,0.04)";
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }
  }, []);

  return (
    <div className="heroArc">
      <canvas ref={ref} className="heroArcCanvas" />
    </div>
  );
}
