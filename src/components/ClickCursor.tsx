import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type ClickBurst = {
  id: number;
  x: number;
  y: number;
};

// 5 radial burst rays around the cursor tip, matching the reference icon
const BURST_RAYS = [
  { angle: -135, distance: 16 },
  { angle: -102, distance: 18 },
  { angle: -68, distance: 18 },
  { angle: -168, distance: 16 },
  { angle: 160, distance: 15 },
];

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, label, [tabindex]:not([tabindex="-1"])';

const ClickCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [bursts, setBursts] = useState<ClickBurst[]>([]);
  const cursorRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(false);
  const pressedRef = useRef(false);
  const interactiveRef = useRef(false);
  const lastTargetRef = useRef<EventTarget | null>(null);
  const burstIdRef = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const media = window.matchMedia("(pointer: fine)");
    const sync = () => setEnabled(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const styleEl = document.createElement("style");
    styleEl.setAttribute("data-click-cursor", "true");
    styleEl.textContent = `
      html, body, *, *::before, *::after {
        cursor: none !important;
      }
    `;
    document.head.appendChild(styleEl);

    const syncArrowScale = () => {
      if (!arrowRef.current) return;
      const scale = pressedRef.current ? 0.86 : interactiveRef.current ? 1.12 : 1;
      arrowRef.current.style.transform = `translate3d(-3px, -3px, 0) scale(${scale})`;
    };

    const setCursorVisible = (next: boolean) => {
      if (visibleRef.current === next) return;
      visibleRef.current = next;
      if (cursorRef.current) {
        cursorRef.current.style.opacity = next ? "1" : "0";
      }
    };

    const handleMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      setCursorVisible(true);

      if (e.target !== lastTargetRef.current) {
        lastTargetRef.current = e.target;
        const nextInteractive =
          e.target instanceof Element ? Boolean(e.target.closest(INTERACTIVE_SELECTOR)) : false;
        if (nextInteractive !== interactiveRef.current) {
          interactiveRef.current = nextInteractive;
          syncArrowScale();
        }
      }
    };

    const handleDown = (e: MouseEvent) => {
      pressedRef.current = true;
      syncArrowScale();
      const id = ++burstIdRef.current;
      setBursts((prev) => [...prev.slice(-5), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 420);
    };

    const handleUp = () => {
      pressedRef.current = false;
      syncArrowScale();
    };

    const handleLeave = () => setCursorVisible(false);
    const handleEnter = () => setCursorVisible(true);

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mousedown", handleDown, { passive: true });
    window.addEventListener("mouseup", handleUp, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      styleEl.remove();
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Click burst animations */}
      <AnimatePresence>
        {bursts.map((burst) => (
          <div
            key={burst.id}
            className="pointer-events-none fixed left-0 top-0 z-[9998]"
            style={{ transform: `translate3d(${burst.x}px, ${burst.y}px, 0)` }}
          >
            {BURST_RAYS.map((ray, idx) => {
              const rad = (ray.angle * Math.PI) / 180;
              const dx = Math.cos(rad) * ray.distance;
              const dy = Math.sin(rad) * ray.distance;

              return (
                <motion.span
                  key={idx}
                  initial={{
                    opacity: 1,
                    x: Math.cos(rad) * 4,
                    y: Math.sin(rad) * 4,
                    scaleY: 0.5,
                  }}
                  animate={{
                    opacity: 0,
                    x: dx,
                    y: dy,
                    scaleY: 1,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.36, ease: "easeOut" }}
                  style={{
                    position: "absolute",
                    left: -1.5,
                    top: -5,
                    width: 3,
                    height: 10,
                    borderRadius: 999,
                    backgroundColor: "#ffffff",
                    boxShadow: "0 0 6px rgba(255, 255, 255, 0.65)",
                    rotate: `${ray.angle + 90}deg`,
                    transformOrigin: "center center",
                  }}
                />
              );
            })}
          </div>
        ))}
      </AnimatePresence>

      {/* Main pointer arrow cursor (zero-React-rerender transform updates) */}
      <div
        ref={cursorRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999]"
        style={{
          opacity: 0,
          transition: "opacity 120ms ease",
          willChange: "transform",
          contain: "layout style",
        }}
      >
        <div
          ref={arrowRef}
          style={{
            transform: "translate3d(-3px, -3px, 0) scale(1)",
            transformOrigin: "3px 3px",
            transition: "transform 110ms cubic-bezier(0.22, 1, 0.36, 1)",
            filter: "drop-shadow(0 2px 5px rgba(0, 0, 0, 0.6))",
            willChange: "transform",
          }}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M6 5L26 14.5L16.8 18.2L13.2 27.5L6 5Z"
              fill="#ffffff"
              stroke="#09090b"
              strokeWidth="2.4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </>
  );
};

export default ClickCursor;
