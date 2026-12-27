import { useEffect, useRef, useState } from "react";
import "./SplashScreen.css";

const DURATION = 2750; // ms (+250ms settle = ~3s total)

// [node index, wire index, message], in the order they light up
const STEPS: [number, number, string][] = [
  [0, 0, "Building the Android app"],
  [1, 3, "Shipping the iOS build"],
  [2, 1, "Spinning up web apps"],
  [3, 4, "Wiring the backend APIs"],
  [4, 2, "Deploying to the server"],
  [5, 5, "Integrating AI across the stack"],
  [6, 6, "Orchestrating AI agents"],
  [7, 7, "Automating the boring stuff"],
];

const SplashScreen = () => {
  const splashRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const [statusText, setStatusText] = useState("Opening the laptop");
  const [done, setDone] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  useEffect(() => {
    const splash = splashRef.current;
    const fill = fillRef.current;
    if (!splash || !fill) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const nodes = splash.querySelectorAll(".node");
    const wires = splash.querySelectorAll(".wire");
    let start: number | undefined;
    let shown = 0;
    let finished = false;
    let rafId = 0;
    let endTimer = 0;
    let unmountTimer = 0;

    const finish = () => {
      if (finished) return;
      finished = true;
      setDone(true);
      document.body.style.overflow = prevOverflow;
      unmountTimer = window.setTimeout(() => {
        setUnmounted(true);
      }, 380);
    };

    const tick = (now: number) => {
      if (finished) return;
      if (start === undefined) start = now;
      const p = Math.min((now - start) / DURATION, 1);
      fill.style.transform = `scaleX(${p})`;

      while (shown < STEPS.length && p >= (shown + 0.3) / 9) {
        const [n, w, msg] = STEPS[shown++];
        nodes[n]?.classList.add("on");
        wires[w]?.classList.add("on");
        setStatusText(msg);
        if (n === 5) splash.classList.add("ai");
      }

      if (p > 0.9) {
        setStatusText("All systems live. Welcome!");
      }

      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        endTimer = window.setTimeout(finish, 250);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      finished = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(endTimer);
      window.clearTimeout(unmountTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (unmounted) return null;

  return (
    <div ref={splashRef} className={`vasan-splash${done ? " done" : ""}`}>
      <svg
        viewBox="0 0 600 456"
        role="img"
        aria-label="A developer typing on a laptop, connected to mobile, web, backend, server, AI, agent orchestration and automation"
      >
        <path className="wire" d="M250 150L130 62" />
        <path className="wire" d="M235 215L130 200" />
        <path className="wire" d="M215 290L130 335" />
        <path className="wire" d="M350 150L470 62" />
        <path className="wire" d="M365 215L470 200" />
        <path className="wire" d="M385 290L470 335" />

        <g className="pulses">
          <circle r="5" fill="#fff">
            <animateMotion dur="1s" repeatCount="indefinite" path="M300 100L300 70" />
          </circle>
          <circle r="5" fill="#fff">
            <animateMotion dur="1s" repeatCount="indefinite" path="M300 372L300 384" />
          </circle>
          <circle r="5" fill="#fff">
            <animateMotion dur="1s" repeatCount="indefinite" begin="-0.00s" path="M250 150L130 62" />
          </circle>
          <circle r="5" fill="#fff">
            <animateMotion dur="1s" repeatCount="indefinite" begin="-0.17s" path="M235 215L130 200" />
          </circle>
          <circle r="5" fill="#fff">
            <animateMotion dur="1s" repeatCount="indefinite" begin="-0.34s" path="M215 290L130 335" />
          </circle>
          <circle r="5" fill="#fff">
            <animateMotion dur="1s" repeatCount="indefinite" begin="-0.51s" path="M350 150L470 62" />
          </circle>
          <circle r="5" fill="#fff">
            <animateMotion dur="1s" repeatCount="indefinite" begin="-0.68s" path="M365 215L470 200" />
          </circle>
          <circle r="5" fill="#fff">
            <animateMotion dur="1s" repeatCount="indefinite" begin="-0.85s" path="M385 290L470 335" />
          </circle>
        </g>
        <path className="wire" d="M300 100L300 70" />
        <path className="wire" d="M300 372L300 384" />

        {/* developer */}
        <path d="M205 330Q205 222 300 222T395 330Z" fill="var(--sp-hoodie)" stroke="#fff" strokeWidth="2" />
        <g className="head">
          <rect x="286" y="190" width="28" height="40" rx="12" fill="var(--sp-skin)" />
          <circle cx="300" cy="160" r="46" fill="var(--sp-skin)" />
          <path
            d="M253 162Q245 100 305 106Q358 108 347 164Q335 135 318 130Q290 148 260 140Z"
            fill="var(--sp-hair)"
            stroke="#fff"
            strokeWidth="2"
          />
          <g fill="none" stroke="#000" strokeWidth="3">
            <rect x="270" y="155" width="24" height="18" rx="6" />
            <rect x="306" y="155" width="24" height="18" rx="6" />
            <path d="M294 162h12M288 188q12 9 24 0" />
          </g>
          <path d="M250 165Q250 100 300 100T350 165" fill="none" stroke="var(--sp-glow)" strokeWidth="7" />
          <rect x="242" y="150" width="14" height="34" rx="7" fill="var(--sp-glow)" />
          <rect x="344" y="150" width="14" height="34" rx="7" fill="var(--sp-glow)" />
        </g>

        {/* hands, laptop, desk */}
        <circle className="hand" cx="212" cy="338" r="13" fill="var(--sp-skin)" />
        <circle className="hand" cx="388" cy="338" r="13" fill="var(--sp-skin)" />
        <path d="M222 260h156q9 0 8 9l-9 82H223l-9-82q-1-9 8-9Z" fill="var(--sp-metal)" />
        <image href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/icons/code-slash.svg" x="282" y="287" width="36" height="36" />
        <rect x="200" y="350" width="200" height="10" rx="5" fill="var(--sp-metal)" />
        <rect x="150" y="362" width="300" height="10" rx="5" fill="var(--sp-line)" />

        <g className="node">
          <rect x="13" y="29" width="144" height="66" rx="12" />
          <image href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/icons/android2.svg" x="73" y="39" width="24" height="24" />
          <text x="85" y="84">Android</text>
        </g>
        <g className="node">
          <rect x="443" y="29" width="144" height="66" rx="12" />
          <image href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/icons/apple.svg" x="503" y="39" width="24" height="24" />
          <text x="515" y="84">iOS</text>
        </g>
        <g className="node">
          <rect x="3" y="167" width="144" height="66" rx="12" />
          <image href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/icons/globe.svg" x="63" y="177" width="24" height="24" />
          <text x="75" y="222">Web apps</text>
        </g>
        <g className="node">
          <rect x="453" y="167" width="144" height="66" rx="12" />
          <image href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/icons/database-fill.svg" x="513" y="177" width="24" height="24" />
          <text x="525" y="222">Backend</text>
        </g>
        <g className="node">
          <rect x="13" y="303" width="144" height="66" rx="12" />
          <image href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/icons/hdd-rack-fill.svg" x="73" y="313" width="24" height="24" />
          <text x="85" y="358">Server + deploy</text>
        </g>
        <g className="node">
          <rect x="443" y="303" width="144" height="66" rx="12" />
          <image href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/icons/robot.svg" x="503" y="313" width="24" height="24" />
          <text x="515" y="358">AI integration</text>
        </g>
        <g className="node">
          <rect x="200" y="4" width="200" height="66" rx="12" />
          <image href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/icons/diagram-3-fill.svg" x="288" y="14" width="24" height="24" />
          <text x="300" y="59">Agent orchestration</text>
        </g>
        <g className="node">
          <rect x="200" y="384" width="200" height="66" rx="12" />
          <image href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/icons/gear-fill.svg" x="288" y="394" width="24" height="24" />
          <text x="300" y="439">Automation</text>
        </g>
      </svg>

      <h1>Vasan is cooking…</h1>
      <p className="vasan-splash-status" aria-live="polite">
        {statusText}
      </p>
      <div className="vasan-splash-bar">
        <div ref={fillRef} className="vasan-splash-fill" />
      </div>
    </div>
  );
};

export default SplashScreen;
