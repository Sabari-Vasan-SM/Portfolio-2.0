import { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import ScrollFloat from "@/components/ScrollFloat";

type Line = { type: "input" | "output" | "error"; text: string };

const commandResponses: Record<string, string> = {
  help: `Available commands:
  about      — Quick intro
  skills     — Technical stack
  projects   — Featured projects
  opensource — Open-source contributions
  experience — Career journey
  education  — Academic background
  contact    — Contact details
  social     — GitHub + LinkedIn
  clear      — Clear terminal`,
  about: `> SabariVasan
  Role: Full Stack & AI Engineer | Forward Deployed Engineer (FDE)
  Focus: AI Integration, RAG, AI Orchestration, AI Automation, Cloud & DevOps
  Location: Erode, Tamil Nadu, India
  Status: Building production AI & SaaS systems`,
  skills: `> Technical Skills:
  AI & RAG:        RAG Pipelines, AI Integration, AI Orchestration, AI Automation, MCP, LangChain/LangGraph
  FDE & Agents:    Multi-Agent Systems, Rapid Prototyping, End-to-End Production Delivery
  Frontend/Mobile: Flutter, React, Next.js, TypeScript, Tailwind CSS
  Backend:         Node.js, Express, FastAPI, Python
  Database:        MongoDB, PostgreSQL, Supabase, pgvector, Redis
  DevOps & Cloud:  Docker, Nginx, Jenkins, GitHub Actions, AWS, Vercel`,
  projects: `> 13 Featured Projects:
  01. Fridayy — Zero-Rewrite MCP Bridge (fridayy.sabari.me)
  02. Athena — Project Intelligence for AI Coding (athena.sabari.me)
  03. Gloss — Salon Management System (iOS, Android & Web)
  04. Customer Retention CRM — E-Commerce CRM Platform (Web & Android)
  05. vasX UI — Flutter Widget Package (pub.dev)
  06. Bike Buddy — Bike service platform
  07. Password Saver — React Native password manager
  08. Air Quality Monitor — IoT dashboard
  09. Billventory — Retail management
  10. E-Learning Platform — Online courses
  11. Sport-Connect — Sports social network
  12. Gear Fault Detection — YOLOv8 CV system
  13. Admission Management — Student enrollment`,
  opensource: `> Open-Source Contributions:
  ● Echo Music (Android / Kotlin / Jetpack Compose) — 5 Merged PRs
    YouTube Music PoToken/InnerTube sync, TrackMatcher, BottomSheet rotation, Enhanced LRC
  ● Ente (ente/ente) — Merged PRs (#15334, #15441)
    V8 OOM fix (347k+ files), macOS FileProvider upload fix, ML sync & Vitest/Flutter tests
  ● SpartanPort (C++ / Vulkan) — 9 Merged PRs (#1434, #1418, #1420, #1417, #1419, #1324, #1323, #1325, #1101)
    HDD shader cache prefetching, 75-80% CPU spike fix, 2GB VRAM/APU stability, MP3 audio fix`,
  experience: `> Professional Experience:
  ● Full Stack & AI Engineer (FDE) @ Harvee Designs (Current)
  ● Web Developer Intern @ InternPe (1 month)
  ● IoT Intern @ Nxt Gen Instruments (1 month)`,
  education: `> Education:
  ● B.Tech IT — Kongu Engineering College (2025 · 6.81 CGPA)
  ● Diploma Mechanical — Sakthi Inst. (2023 · 85%)
  ● HSLC — SVV Hr. Sec. School (2021 · 85%)
  ● SSLC — Govt Boys Hr. Sec. School (2019 · 68%)`,
  contact: `> Contact Info:
  Email: sabarivasan1239@gmail.com
  Phone: +91 9677465071
  Location: Erode, Tamil Nadu, India`,
  social: `> Social Links:
  GitHub:   https://github.com/Sabari-Vasan-SM
  LinkedIn: https://www.linkedin.com/in/sabarivasan-s-m-b10229255/`,
};

const TerminalSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [lines, setLines] = useState<Line[]>([
    { type: "output", text: '> Welcome to SabariVasan\'s terminal. Type "help" for commands.' },
  ]);
  const [typingQueue, setTypingQueue] = useState<Line[]>([]);
  const [input, setInput] = useState("");
  const terminalBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const body = terminalBodyRef.current;
    if (!body) return;

    body.scrollTo({
      top: body.scrollHeight,
      behavior: "auto",
    });
  }, [lines]);

  useEffect(() => {
    if (!typingQueue.length) return;

    const current = typingQueue[0];
    let charIndex = 0;

    setLines((prev) => [...prev, { type: current.type, text: "" }]);

    const timer = window.setInterval(() => {
      charIndex += 1;

      setLines((prev) => {
        if (!prev.length) return prev;

        const next = [...prev];
        const last = next[next.length - 1];
        next[next.length - 1] = { ...last, text: current.text.slice(0, charIndex) };
        return next;
      });

      if (charIndex >= current.text.length) {
        window.clearInterval(timer);
        setTypingQueue((prev) => prev.slice(1));
      }
    }, 12);

    return () => window.clearInterval(timer);
  }, [typingQueue]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();

    if (!trimmed) {
      setInput("");
      return;
    }

    setLines((prev) => [...prev, { type: "input", text: `$ ${cmd}` }]);

    if (trimmed === "clear") {
      setTypingQueue([]);
      setLines([{ type: "output", text: '> Terminal cleared. Type "help" for commands.' }]);
    } else if (commandResponses[trimmed]) {
      setTypingQueue((prev) => [...prev, { type: "output", text: commandResponses[trimmed] }]);
    } else {
      setTypingQueue((prev) => [...prev, { type: "error", text: `command not found: ${trimmed}. Try "help".` }]);
    }

    setInput("");
  };

  return (
    <section id="terminal" className="py-16 md:py-24 px-6" ref={ref}>
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}>
          <p
            className="text-terminal-dim text-xs tracking-widest mb-2 section-tag cursor-target inline-block"
            data-cursor-label="SECTION: TERMINAL"
          >
            <span className="text-terminal-green">~/</span>terminal
          </p>
          <ScrollFloat
            containerClassName="text-3xl md:text-4xl font-bold mb-6 text-foreground cursor-target"
            data-cursor-label="INTERACTIVE TERMINAL"
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="center bottom+=50%"
            scrollEnd="bottom bottom-=40%"
            stagger={0.03}
          >
            Interactive Terminal
          </ScrollFloat>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="terminal-border rounded-xl bg-card overflow-hidden"
        >
          {/* Title bar */}
          <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-secondary/30">
            <div className="w-2.5 h-2.5 rounded-full bg-terminal-red/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-terminal-amber/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-terminal-green/60" />
            <span className="text-[10px] text-muted-foreground ml-2">sabari@portfolio:~</span>
          </div>

          {/* Terminal body */}
          <div ref={terminalBodyRef} className="p-4 h-80 overflow-y-auto text-sm">
            {lines.map((line, i) => (
              <div key={i} className={`mb-1 whitespace-pre-wrap ${line.type === "input" ? "text-terminal-cyan" :
                line.type === "error" ? "text-terminal-red" :
                  "text-foreground"
                }`}>
                {line.text}
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="flex items-center gap-2 px-4 py-3 border-t border-border">
            <span className="text-terminal-green text-sm">$</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCommand(input)}
              placeholder="type a command..."
              className="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground/40"
              autoFocus={false}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TerminalSection;
