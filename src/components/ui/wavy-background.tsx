import React, { memo, useEffect, useRef } from "react";
import { createNoise3D } from "simplex-noise";

export const WavyBackground = memo(({
  children,
  className,
  containerClassName,
  colors,
  waveWidth,
  backgroundFill,
  blur = 10,
  speed = "fast",
  waveOpacity = 0.5,
  fillContainer = false,
  ...props
}: {
  children?: any;
  className?: string;
  containerClassName?: string;
  colors?: string[];
  waveWidth?: number;
  backgroundFill?: string;
  blur?: number;
  speed?: "slow" | "fast";
  waveOpacity?: number;
  fillContainer?: boolean;
  [key: string]: any;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !container || !ctx) return;

    const noise = createNoise3D();
    const waveColors = colors ?? [
      "#38bdf8", "#818cf8", "#c084fc", "#e879f9", "#22d3ee",
    ];
    // Preserve the original appearance at normal viewport sizes, while bounding
    // backing-store memory when crawlers or huge viewports request giant canvases.
    const maxCanvasDimension = 4096;
    let w = 0;
    let h = 0;
    let nt = 0;
    let animationId: number | null = null;
    let inView = true;
    let disposed = false;
    let lastFrame = -Infinity;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const resizeCanvas = () => {
      w = Math.max(1, fillContainer ? container.clientWidth : window.innerWidth);
      h = Math.max(1, fillContainer ? container.clientHeight : window.innerHeight);
      const scale = Math.min(0.5, maxCanvasDimension / Math.max(w, h));
      const backingWidth = Math.max(1, Math.round(w * scale));
      const backingHeight = Math.max(1, Math.round(h * scale));

      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      if (canvas.width !== backingWidth || canvas.height !== backingHeight) {
        canvas.width = backingWidth;
        canvas.height = backingHeight;
      }
      ctx.setTransform(backingWidth / w, 0, 0, backingHeight / h, 0, 0);
      ctx.filter = "none";
    };

    const shouldAnimate = () => !disposed && inView && !document.hidden;

    const render = (now: number = performance.now()) => {
      animationId = null;
      if (!shouldAnimate()) return;
      if (!reduced.matches && now - lastFrame < 1000 / 24) { animationId = requestAnimationFrame(render); return; }
      lastFrame = now;

      ctx.fillStyle = backgroundFill || "black";
      ctx.globalAlpha = waveOpacity || 0.5;
      ctx.fillRect(0, 0, w, h);
      nt += speed === "fast" ? 0.005 : 0.0025;
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.lineWidth = waveWidth || 50;
        ctx.strokeStyle = waveColors[i % waveColors.length];
        // On oversized logical canvases avoid more samples than the backing image needs.
        const step = Math.max(10, w / maxCanvasDimension);
        for (let x = 0; x < w; x += step) {
          const y = noise(x / 800, 0.3 * i, nt) * 100;
          ctx.lineTo(x, y + h * 0.5);
        }
        ctx.stroke();
        ctx.closePath();
      }

      if (!reduced.matches) animationId = requestAnimationFrame(render);
    };

    const syncAnimation = () => {
      if (shouldAnimate()) {
        if (!reduced.matches && animationId === null) animationId = requestAnimationFrame(render);
      } else if (animationId !== null) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }
    };

    resizeCanvas();
    // Start immediately, retaining the initial hero animation.
    render();

    const handleResize = () => {
      resizeCanvas();
      if (reduced.matches) render();
      else syncAnimation();
    };
    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", syncAnimation);
    const changeMotion = () => { if (reduced.matches && animationId !== null) { cancelAnimationFrame(animationId); animationId = null; } syncAnimation(); };
    reduced.addEventListener("change", changeMotion);
    const resizeObserver = fillContainer && typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(handleResize)
      : undefined;
    resizeObserver?.observe(container);

    const visibilityObserver = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
          syncAnimation();
        })
      : undefined;
    visibilityObserver?.observe(container);

    return () => {
      disposed = true;
      syncAnimation();
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", syncAnimation);
      reduced.removeEventListener("change", changeMotion);
      resizeObserver?.disconnect();
      visibilityObserver?.disconnect();
    };
  }, [fillContainer, blur, colors, waveWidth, backgroundFill, speed, waveOpacity]);

  const containerClasses = fillContainer
    ? `relative h-full w-full overflow-hidden${containerClassName ? ` ${containerClassName}` : ""}`
    : `flex h-screen flex-col items-center justify-center${containerClassName ? ` ${containerClassName}` : ""}`;

  return (
    <div ref={containerRef} className={containerClasses}>
      <canvas
        className="absolute inset-0 z-0" aria-hidden="true"
        ref={canvasRef}
        id="canvas"
        style={{
          filter: `blur(${blur}px)`,
        }}
      ></canvas>
      {children ? (
        <div
          className={`relative z-10${className ? ` ${className}` : ""}`}
          {...props}
        >
          {children}
        </div>
      ) : null}
    </div>
  );
});
