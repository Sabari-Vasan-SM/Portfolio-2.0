import React, { Children, useCallback, useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import "./ScrollStack.css";

export interface ScrollStackItemProps {
  children: ReactNode;
  className?: string;
  itemClassName?: string;
}

export const ScrollStackItem: React.FC<ScrollStackItemProps> = ({
  children,
  className = "",
  itemClassName = "",
}) => (
  <div className={`scroll-stack-card ${className} ${itemClassName}`.trim()}>
    <div className="scroll-stack-card__shade" aria-hidden="true" />
    <div className="relative z-[2] h-full">{children}</div>
  </div>
);

export interface ScrollStackProps {
  children: ReactNode;
  className?: string;
  contained?: boolean;
  stackGap?: number;
  baseTop?: number;
  scaleStep?: number;
  dimStep?: number;
}

const ScrollStack: React.FC<ScrollStackProps> = ({
  children,
  className = "",
  contained = false,
  stackGap = 18,
  baseTop = 100,
  scaleStep = 0.04,
  dimStep = 0.18,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const items = Children.toArray(children);

  const updateTransforms = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const containerTop = contained ? container.getBoundingClientRect().top : 0;

    slotRefs.current.forEach((slot, index) => {
      if (!slot) return;
      const card = slot.querySelector<HTMLElement>(".scroll-stack-card");
      if (!card) return;

      const stickyTop = baseTop + index * stackGap;
      let progress = 0;

      const nextSlot = slotRefs.current[index + 1];
      if (nextSlot) {
        const nextRect = nextSlot.getBoundingClientRect();
        const nextTopRelative = nextRect.top - containerTop;
        const nextStickyTop = baseTop + (index + 1) * stackGap;
        const distance = nextTopRelative - nextStickyTop;
        const maxRange = 240;
        progress = Math.min(1, Math.max(0, 1 - distance / maxRange));
      }

      const scale = 1 - progress * scaleStep * (items.length - index > 1 ? 1 : 0);
      const dim = progress * dimStep;

      card.style.transform = `scale(${scale.toFixed(4)})`;
      card.style.setProperty("--scroll-stack-dim", dim.toFixed(3));
      slot.style.top = `${stickyTop}px`;
    });
  }, [baseTop, contained, dimStep, items.length, scaleStep, stackGap]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateTransforms);
    };

    updateTransforms();
    const scrollTarget: EventTarget = contained ? container : window;
    scrollTarget.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(rafId);
      scrollTarget.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [contained, updateTransforms]);

  return (
    <div
      ref={containerRef}
      className={`scroll-stack ${contained ? "scroll-stack--contained" : ""} ${className}`.trim()}
    >
      <div className="scroll-stack__inner">
        {items.map((child, index) => (
          <div
            key={index}
            ref={(el) => {
              slotRefs.current[index] = el;
            }}
            className="scroll-stack__slot"
            style={{ top: `${baseTop + index * stackGap}px` } as CSSProperties}
          >
            {child}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScrollStack;
