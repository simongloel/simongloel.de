"use client";

// After 21st.dev "Globe Flights" by shuding, id 11603
import { useEffect, useRef } from "react";
import createGlobe from "cobe";

type Point = [number, number];
type Props = { markers: Point[]; arcs: { from: Point; to: Point }[]; label: string };

export function Globe({ markers, arcs, label }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Start with central Europe in front.
    let phi = 4.45;
    let theta = 0.55;
    let drag: { x: number; y: number } | null = null;
    let frame = 0;
    let globe: ReturnType<typeof createGlobe> | null = null;

    function start() {
      globe?.destroy();
      cancelAnimationFrame(frame);
      const width = canvas.offsetWidth;
      if (!width) return;
      const dark = scheme.matches;
      const accent: [number, number, number] = dark ? [0.2, 0.78, 0.56] : [0.06, 0.54, 0.37];
      globe = createGlobe(canvas, {
        devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        width,
        height: width,
        phi,
        theta,
        dark: dark ? 1 : 0,
        diffuse: dark ? 1.2 : 1.5,
        mapSamples: 16000,
        mapBrightness: dark ? 5 : 8,
        baseColor: dark ? [0.32, 0.33, 0.36] : [0.98, 0.98, 0.99],
        glowColor: dark ? [0.14, 0.15, 0.17] : [0.93, 0.94, 0.94],
        markerColor: accent,
        markerElevation: 0,
        markers: markers.map((location) => ({ location, size: 0.025 })),
        arcs,
        arcColor: accent,
        arcWidth: 0.4,
        arcHeight: 0.2,
      });
      const draw = () => {
        if (!drag && !still) phi += 0.002;
        globe!.update({ phi, theta });
        frame = requestAnimationFrame(draw);
      };
      draw();
    }

    const down = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY };
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      phi += (e.clientX - drag.x) / 200;
      theta = Math.max(-1, Math.min(1, theta + (e.clientY - drag.y) / 300));
      drag = { x: e.clientX, y: e.clientY };
    };
    const up = () => (drag = null);
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    scheme.addEventListener("change", start);
    start();

    return () => {
      cancelAnimationFrame(frame);
      globe?.destroy();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      scheme.removeEventListener("change", start);
    };
  }, [markers, arcs]);

  return (
    <div className="mx-auto aspect-square w-full max-w-xl">
      <canvas ref={canvasRef} role="img" aria-label={label} className="h-full w-full cursor-grab touch-pan-y active:cursor-grabbing" />
    </div>
  );
}
