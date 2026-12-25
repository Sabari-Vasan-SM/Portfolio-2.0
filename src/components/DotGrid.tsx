import React, { useCallback, useEffect, useMemo, useRef } from "react";
import "./DotGrid.css";

type Dot = {
    cx: number;
    cy: number;
    xOffset: number;
    yOffset: number;
    vx: number;
    vy: number;
    animating: boolean;
};

export interface DotGridProps {
    dotSize?: number;
    gap?: number;
    baseColor?: string;
    activeColor?: string;
    proximity?: number;
    shockRadius?: number;
    shockStrength?: number;
    resistance?: number;
    returnDuration?: number;
    className?: string;
    style?: React.CSSProperties;
}

function hexToRgb(hex: string) {
    const m = hex.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
    if (!m) return { r: 0, g: 0, b: 0 };
    return {
        r: parseInt(m[1], 16),
        g: parseInt(m[2], 16),
        b: parseInt(m[3], 16),
    };
}

const DotGrid: React.FC<DotGridProps> = ({
    dotSize = 5,
    gap = 15,
    baseColor = "#1a1a1a",
    activeColor = "#ffffff",
    proximity = 120,
    shockRadius = 250,
    shockStrength = 5,
    className = "",
    style,
}) => {
    const wrapperRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const baseCanvasRef = useRef<HTMLCanvasElement | null>(null);
    const dotsRef = useRef<Dot[]>([]);
    const rectRef = useRef({ left: 0, top: 0, width: 0, height: 0, dpr: 1 });
    const pointerRef = useRef({ x: -9999, y: -9999 });
    const activeAnimCountRef = useRef(0);
    const lastMoveTimeRef = useRef(0);
    const rafIdRef = useRef(0);

    const baseRgb = useMemo(() => hexToRgb(baseColor), [baseColor]);
    const activeRgb = useMemo(() => hexToRgb(activeColor), [activeColor]);

    const drawFrame = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const { width, height, dpr } = rectRef.current;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const baseCanvas = baseCanvasRef.current;
        const hasAnim = activeAnimCountRef.current > 0;
        const { x: px, y: py } = pointerRef.current;
        const proximitySq = proximity * proximity;
        const radius = dotSize / 2;
        const twoPi = Math.PI * 2;

        // Fast path: blit pre-rendered static base grid and only draw interactive dots near pointer
        if (baseCanvas && !hasAnim) {
            ctx.drawImage(baseCanvas, 0, 0, width * dpr, height * dpr);
            if (px < -1000 || py < -1000) return;

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            for (const dot of dotsRef.current) {
                const dx = dot.cx - px;
                const dy = dot.cy - py;
                const dsq = dx * dx + dy * dy;
                if (dsq <= proximitySq) {
                    const t = 1 - Math.sqrt(dsq) / proximity;
                    const r = Math.round(baseRgb.r + (activeRgb.r - baseRgb.r) * t);
                    const g = Math.round(baseRgb.g + (activeRgb.g - baseRgb.g) * t);
                    const b = Math.round(baseRgb.b + (activeRgb.b - baseRgb.b) * t);
                    ctx.beginPath();
                    ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
                    ctx.arc(dot.cx, dot.cy, radius, 0, twoPi);
                    ctx.fill();
                }
            }
            return;
        }

        // Shockwave path: step lightweight spring physics & batch static dots
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.beginPath();
        ctx.fillStyle = baseColor;
        const nearDots: { ox: number; oy: number; dsq: number }[] = [];

        for (const dot of dotsRef.current) {
            if (dot.animating) {
                // Spring back to (0, 0)
                const ax = -dot.xOffset * 0.14;
                const ay = -dot.yOffset * 0.14;
                dot.vx = (dot.vx + ax) * 0.78;
                dot.vy = (dot.vy + ay) * 0.78;
                dot.xOffset += dot.vx;
                dot.yOffset += dot.vy;
                if (
                    Math.abs(dot.xOffset) < 0.08 &&
                    Math.abs(dot.yOffset) < 0.08 &&
                    Math.abs(dot.vx) < 0.08 &&
                    Math.abs(dot.vy) < 0.08
                ) {
                    dot.xOffset = 0;
                    dot.yOffset = 0;
                    dot.vx = 0;
                    dot.vy = 0;
                    dot.animating = false;
                    activeAnimCountRef.current = Math.max(0, activeAnimCountRef.current - 1);
                }
            }

            const ox = dot.cx + dot.xOffset;
            const oy = dot.cy + dot.yOffset;
            const dx = dot.cx - px;
            const dy = dot.cy - py;
            const dsq = dx * dx + dy * dy;

            if (dsq <= proximitySq) {
                nearDots.push({ ox, oy, dsq });
            } else {
                ctx.moveTo(ox + radius, oy);
                ctx.arc(ox, oy, radius, 0, twoPi);
            }
        }
        ctx.fill();

        for (const nd of nearDots) {
            const t = 1 - Math.sqrt(nd.dsq) / proximity;
            const r = Math.round(baseRgb.r + (activeRgb.r - baseRgb.r) * t);
            const g = Math.round(baseRgb.g + (activeRgb.g - baseRgb.g) * t);
            const b = Math.round(baseRgb.b + (activeRgb.b - baseRgb.b) * t);
            ctx.beginPath();
            ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
            ctx.arc(nd.ox, nd.oy, radius, 0, twoPi);
            ctx.fill();
        }
    }, [proximity, dotSize, baseColor, baseRgb, activeRgb]);

    const scheduleLoop = useCallback(() => {
        if (rafIdRef.current) return;

        const loop = () => {
            drawFrame();
            const isMoving = performance.now() - lastMoveTimeRef.current < 120;
            if (isMoving || activeAnimCountRef.current > 0) {
                rafIdRef.current = requestAnimationFrame(loop);
            } else {
                rafIdRef.current = 0;
            }
        };

        rafIdRef.current = requestAnimationFrame(loop);
    }, [drawFrame]);

    const buildGrid = useCallback(() => {
        const wrap = wrapperRef.current;
        const canvas = canvasRef.current;
        if (!wrap || !canvas) return;

        const rect = wrap.getBoundingClientRect();
        const { width, height } = rect;
        if (
            rectRef.current.width === width &&
            Math.abs(rectRef.current.height - height) < 120 &&
            dotsRef.current.length > 0
        ) {
            return;
        }
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        rectRef.current = { left: rect.left, top: rect.top, width, height, dpr };

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;

        const cols = Math.floor((width + gap) / (dotSize + gap));
        const rows = Math.floor((height + gap) / (dotSize + gap));
        const cell = dotSize + gap;

        const gridW = cell * cols - gap;
        const gridH = cell * rows - gap;

        const startX = (width - gridW) / 2 + dotSize / 2;
        const startY = (height - gridH) / 2 + dotSize / 2;

        const dots: Dot[] = [];
        for (let y = 0; y < rows; y += 1) {
            for (let x = 0; x < cols; x += 1) {
                dots.push({
                    cx: startX + x * cell,
                    cy: startY + y * cell,
                    xOffset: 0,
                    yOffset: 0,
                    vx: 0,
                    vy: 0,
                    animating: false,
                });
            }
        }
        dotsRef.current = dots;

        // Pre-render base dot grid to offscreen canvas once
        const offscreen = baseCanvasRef.current || document.createElement("canvas");
        offscreen.width = canvas.width;
        offscreen.height = canvas.height;
        const octx = offscreen.getContext("2d");
        if (octx) {
            octx.setTransform(dpr, 0, 0, dpr, 0, 0);
            octx.clearRect(0, 0, width, height);
            octx.beginPath();
            octx.fillStyle = baseColor;
            const r = dotSize / 2;
            const twoPi = Math.PI * 2;
            for (const dot of dots) {
                octx.moveTo(dot.cx + r, dot.cy);
                octx.arc(dot.cx, dot.cy, r, 0, twoPi);
            }
            octx.fill();
            baseCanvasRef.current = offscreen;
        }

        drawFrame();
    }, [dotSize, gap, baseColor, drawFrame]);

    useEffect(() => {
        buildGrid();

        const ro = new ResizeObserver(buildGrid);
        if (wrapperRef.current) {
            ro.observe(wrapperRef.current);
        }

        return () => ro.disconnect();
    }, [buildGrid]);

    useEffect(() => {
        return () => {
            if (rafIdRef.current) {
                cancelAnimationFrame(rafIdRef.current);
            }
        };
    }, []);

    useEffect(() => {
        const onMove = (e: MouseEvent) => {
            pointerRef.current.x = e.clientX - rectRef.current.left;
            pointerRef.current.y = e.clientY - rectRef.current.top;
            lastMoveTimeRef.current = performance.now();
            scheduleLoop();
        };

        const onLeave = () => {
            pointerRef.current.x = -9999;
            pointerRef.current.y = -9999;
            drawFrame();
        };

        const onClick = (e: MouseEvent) => {
            const cx = e.clientX - rectRef.current.left;
            const cy = e.clientY - rectRef.current.top;
            const shockSq = shockRadius * shockRadius;

            for (const dot of dotsRef.current) {
                const dx = dot.cx - cx;
                const dy = dot.cy - cy;
                const dsq = dx * dx + dy * dy;
                if (dsq > shockSq) continue;

                const dist = Math.sqrt(dsq);
                const falloff = Math.max(0, 1 - dist / shockRadius);
                dot.vx += dx * shockStrength * 0.25 * falloff;
                dot.vy += dy * shockStrength * 0.25 * falloff;
                if (!dot.animating) {
                    dot.animating = true;
                    activeAnimCountRef.current++;
                }
            }
            scheduleLoop();
        };

        window.addEventListener("mousemove", onMove, { passive: true });
        window.addEventListener("mouseleave", onLeave);
        window.addEventListener("click", onClick, { passive: true });

        return () => {
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("mouseleave", onLeave);
            window.removeEventListener("click", onClick);
        };
    }, [shockRadius, shockStrength, scheduleLoop, drawFrame]);

    return (
        <section className={`dot-grid ${className}`.trim()} style={style}>
            <div ref={wrapperRef} className="dot-grid__wrap">
                <canvas ref={canvasRef} className="dot-grid__canvas" />
            </div>
        </section>
    );
};

export default DotGrid;
