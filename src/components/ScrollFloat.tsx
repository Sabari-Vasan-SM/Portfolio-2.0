import { useEffect, useMemo, useRef, type ReactNode, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsMobile } from "@/hooks/use-mobile";
import "./ScrollFloat.css";

gsap.registerPlugin(ScrollTrigger);

interface ScrollFloatProps extends React.HTMLAttributes<HTMLHeadingElement> {
    children: ReactNode;
    scrollContainerRef?: RefObject<HTMLElement>;
    containerClassName?: string;
    textClassName?: string;
    animationDuration?: number;
    ease?: string;
    scrollStart?: string;
    scrollEnd?: string;
    stagger?: number;
}

const ScrollFloat = ({
    children,
    scrollContainerRef,
    containerClassName = "",
    textClassName = "",
    animationDuration = 1,
    ease = "back.inOut(2)",
    scrollStart = "center bottom+=50%",
    scrollEnd = "bottom bottom-=40%",
    stagger = 0.03,
    ...rest
}: ScrollFloatProps) => {
    const containerRef = useRef<HTMLHeadingElement>(null);
    const isMobile = useIsMobile();

    const splitText = useMemo(() => {
        const text = typeof children === "string" ? children : "";
        return text.split("").map((char, index) => (
            <span className="char" key={index}>
                {char === " " ? "\u00A0" : char}
            </span>
        ));
    }, [children]);

    useEffect(() => {
        if (isMobile) return;

        const el = containerRef.current;
        if (!el) return;

        const ctx = gsap.context(() => {
            const scroller = scrollContainerRef?.current ?? window;
            const charElements = el.querySelectorAll(".char");

            gsap.fromTo(
                charElements,
                {
                    opacity: 0,
                    yPercent: 120,
                    scaleY: 2.3,
                    scaleX: 0.7,
                    transformOrigin: "50% 0%",
                },
                {
                    duration: animationDuration,
                    ease,
                    opacity: 1,
                    yPercent: 0,
                    scaleY: 1,
                    scaleX: 1,
                    stagger,
                    scrollTrigger: {
                        trigger: el,
                        scroller,
                        start: scrollStart,
                        end: scrollEnd,
                        scrub: true,
                    },
                },
            );
        }, el);

        return () => ctx.revert();
    }, [scrollContainerRef, animationDuration, ease, scrollStart, scrollEnd, stagger, isMobile]);

    if (isMobile) {
        return (
            <h2 ref={containerRef} className={`scroll-float ${containerClassName}`.trim()} {...rest}>
                <span className={`scroll-float-text ${textClassName}`.trim()}>{children}</span>
            </h2>
        );
    }

    return (
        <h2 ref={containerRef} className={`scroll-float ${containerClassName}`.trim()} {...rest}>
            <span className={`scroll-float-text ${textClassName}`.trim()}>{splitText}</span>
        </h2>
    );
};

export default ScrollFloat;
