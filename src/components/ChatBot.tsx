import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Trash2 } from "lucide-react";
import GhostComplete from "@/components/GhostComplete";

type ChatMessage = {
  role: "user" | "bot";
  text: string;
};

const TypedReply = ({ text, onTick }: { text: string; onTick?: () => void }) => {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    let idx = 0;
    const step = text.length > 180 ? 3 : 2;
    const timer = window.setInterval(() => {
      idx = Math.min(text.length, idx + step);
      setDisplayed(text.slice(0, idx));
      onTick?.();
      if (idx >= text.length) {
        window.clearInterval(timer);
        setDone(true);
      }
    }, 16);
    return () => window.clearInterval(timer);
  }, [text]);

  return (
    <span>
      {displayed}
      {!done && <span className="inline-block w-1.5 h-3.5 ml-0.5 align-middle bg-terminal-green animate-pulse" />}
    </span>
  );
};

const portfolioSuggestions = [
  "Who is SabariVasan and what does he do?",
  "What AI, RAG, and automation skills does Sabari have?",
  "Tell me about Fridayy and Athena projects.",
  "What open-source contributions has Sabari made?",
  "What is Sabari's work experience and education?",
  "How can I contact or hire SabariVasan?",
];

const starterPrompts = [
  "Who is SabariVasan?",
  "Fridayy & Athena",
  "Open Source PRs",
  "AI & RAG Skills",
];

const knowledgeBase: { keywords: string[]; answer: string }[] = [
  {
    keywords: ["fridayy", "mcp bridge", "openapi"],
    answer:
      "Fridayy (fridayy.sabari.me) is Sabari's local-first, zero-rewrite bridge that converts REST APIs, OpenAPI 3.0/3.1 & Swagger 2.0 specs, and Node.js backends into secure AI-ready MCP tools with a 3-tier zero-trust risk engine, secret isolation, and Stdio/SSE transport.",
  },
  {
    keywords: ["athena", "project intelligence", "codebase"],
    answer:
      "Athena (athena.sabari.me) is Sabari's local-first, open-source project intelligence CLI & 12-tool read-only MCP server that turns any codebase into evidence-backed knowledge (FACT, DETECTED, INFERRED, UNKNOWN) for Claude Code, Cursor, Codex, Copilot, Gemini CLI, and Antigravity.",
  },
  {
    keywords: ["open source", "opensource", "echo", "ente", "spartan", "pr", "pull request"],
    answer:
      "Sabari has merged open-source PRs across 3 major projects:\n• Echo Music (Kotlin / Jetpack Compose): 5 merged PRs (YouTube Music PoToken/InnerTube sync, TrackMatcher, BottomSheet rotation, Enhanced LRC).\n• Ente (ente/ente): Fixed V8 OOM crash on 347k+ files (PR #15334), macOS FileProvider upload fix (PR #15441), ML sync disk writes & Vitest/Flutter tests.\n• SpartanPort (C++ / Vulkan): 9 merged PRs for HDD shader cache prefetching, 75–80% CPU spike fixes, 2 GB VRAM/APU stability, and MP3 audio decoding.",
  },
  {
    keywords: ["ai", "rag", "orchestration", "automation", "agent", "mcp", "langchain", "langgraph", "fde"],
    answer:
      "Sabari specializes in AI Integration, RAG pipelines (pgvector, vector search, embeddings), Multi-Agent Orchestration (LangChain, LangGraph, MCP), AI Workflow Automation (n8n, webhooks, event-driven APIs), and Forward Deployed Engineering (FDE) end-to-end delivery.",
  },
  {
    keywords: ["project", "work", "gloss", "crm", "vasx", "bike", "billventory", "password", "air quality", "gear"],
    answer:
      "Sabari has 13 featured works including Fridayy (MCP bridge), Athena (AI coding intelligence), Gloss Salon Management System (iOS, Android & Web), E-Commerce Customer Retention CRM, vasX UI (Flutter package on pub.dev), Bike Buddy, Billventory, Password Saver, Air Quality Monitor (IoT), and YOLOv8 Gear Fault Detection.",
  },
  {
    keywords: ["skill", "tech", "stack", "frontend", "backend", "database", "devops", "cloud", "flutter", "react"],
    answer:
      "Sabari's stack spans AI & Orchestration (RAG, MCP, LangChain/LangGraph, n8n), Frontend/Mobile (React, Next.js, TypeScript, Flutter, React Native), Backend (Node.js, Express, FastAPI, Python), Databases (PostgreSQL, pgvector, MongoDB, Supabase, Redis), and DevOps/Cloud (Docker, Nginx, GitHub Actions, Jenkins, AWS, Vercel).",
  },
  {
    keywords: ["experience", "job", "company", "harvee", "intern", "journey", "career"],
    answer:
      "Sabari is currently a Full Stack Developer (FDE) at Harvee Designs (Coimbatore), building and deploying AI-integrated SaaS applications. Previously he completed internships at InternPe (Web Developer Intern) and Nxt Gen Instruments (IoT Intern).",
  },
  {
    keywords: ["education", "college", "degree", "b.tech", "school", "kongu", "cgpa"],
    answer:
      "Sabari completed his B.Tech in Information Technology at Kongu Engineering College (2025, 6.81 CGPA), preceded by a Diploma in Mechanical Engineering at Sakthi Institute of Technology (2023, 85%).",
  },
  {
    keywords: ["contact", "email", "phone", "whatsapp", "hire", "reach", "social", "github", "linkedin", "location", "where"],
    answer:
      "You can reach SabariVasan at sabarivasan1239@gmail.com, call or WhatsApp +91 9677465071, or connect via GitHub (Sabari-Vasan-SM) and LinkedIn. He is based in Erode, Tamil Nadu, India.",
  },
  {
    keywords: ["who", "about", "sabari", "vasan", "hi", "hello", "hey"],
    answer:
      "Sabarivasan SM is a Full Stack Developer with a Forward Deployed Engineer (FDE) mindset based in Erode, India. He builds scalable Web & Mobile SaaS apps, AI integrations, RAG pipelines, multi-agent orchestration, and automation workflows—and actively contributes to open source.",
  },
];

const getPortfolioAnswer = (query: string): string => {
  const lower = query.toLowerCase();
  for (const entry of knowledgeBase) {
    if (entry.keywords.some((kw) => lower.includes(kw))) {
      return entry.answer;
    }
  }
  return "I can answer anything about SabariVasan—try asking about his AI/RAG/automation skills, Fridayy & Athena, open-source PRs (Echo Music, Ente, SpartanPort), experience at Harvee Designs, education, or contact info!";
};

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const handleAsk = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    const reply = getPortfolioAnswer(trimmed);
    setMessages((prev) => [...prev, { role: "user", text: trimmed }, { role: "bot", text: reply }]);
  };

  const toggleChat = () => {
    setOpen((prev) => {
      if (prev) {
        setMessages([]);
      }
      return !prev;
    });
  };

  return (
    <>
      {/* Toggle button */}
      <motion.button
        onClick={toggleChat}
        className="fixed bottom-[76px] right-4 md:bottom-6 md:right-6 z-[70] w-11 h-11 md:w-12 md:h-12 terminal-border rounded-xl bg-card flex items-center justify-center cursor-pointer hover:border-terminal-green/50 transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        animate={{ boxShadow: open ? "none" : "0 0 15px hsl(0 0% 100% / 0.1)" }}
        aria-label="Toggle Sabari assistant"
      >
        {open ? (
          <span className="text-terminal-green text-lg">×</span>
        ) : (
          <Sparkles size={20} className="text-terminal-green" />
        )}
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            {/* Blurred Background Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={toggleChat}
              className="fixed inset-0 z-[60] bg-black/25 backdrop-blur-sm"
              aria-hidden="true"
            />

            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="fixed bottom-[132px] right-4 md:bottom-20 md:right-6 z-[70] w-[min(92vw,390px)] rounded-[21px] border border-white/10 bg-[#19191b] shadow-2xl overflow-hidden flex flex-col"
            >
            {/* Unified ChatGPT-style Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-zinc-100">
                  <Sparkles size={13} />
                </span>
                <span className="text-xs font-medium text-zinc-100 tracking-tight">
                  Ask anything about Sabari
                </span>
              </div>

              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => setMessages([])}
                  className="text-zinc-400 hover:text-zinc-100 transition-colors p-1 rounded-md hover:bg-white/5 cursor-pointer"
                  aria-label="Clear conversation"
                  title="Clear chat"
                >
                  <Trash2 size={13} />
                </button>
              )}
            </div>

            {/* ChatGPT-style Message Thread Inside the Same Box */}
            <div
              ref={scrollRef}
              className="max-h-64 min-h-[120px] overflow-y-auto px-4 py-3 space-y-3.5"
            >
              {messages.length === 0 ? (
                <div className="space-y-2.5 py-2">
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Ask me about Sabari&apos;s skills, AI/RAG work, Fridayy &amp; Athena, open-source PRs, or experience.
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {starterPrompts.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => handleAsk(prompt)}
                        className="text-[11px] px-2.5 py-1 rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((msg, i) =>
                  msg.role === "user" ? (
                    <div key={i} className="flex justify-end">
                      <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-white/10 px-3.5 py-2 text-xs text-zinc-100 leading-relaxed">
                        {msg.text}
                      </div>
                    </div>
                  ) : (
                    <div key={i} className="flex items-start gap-2.5">
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#101012] text-zinc-200">
                        <Sparkles size={12} />
                      </span>
                      <div className="flex-1 text-xs text-zinc-200 leading-relaxed whitespace-pre-line">
                        {i === messages.length - 1 ? (
                          <TypedReply
                            text={msg.text}
                            onTick={() => {
                              if (scrollRef.current) {
                                scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
                              }
                            }}
                          />
                        ) : (
                          msg.text
                        )}
                      </div>
                    </div>
                  ),
                )
              )}
            </div>

            {/* GhostComplete Composer Inside the Same Box */}
            <GhostComplete
              defaultValue=""
              suggestions={portfolioSuggestions}
              onSend={handleAsk}
              hideHeader
              actionLabel="Ask"
              placeholder="Ask anything about Sabari…"
              background="transparent"
              editorColor="#101012"
              color="#fafafa"
              accent="#c3aeff"
              width="100%"
              radius={18}
              duration={190}
              minRows={1}
              maxRows={3}
              wordByWord
            />
          </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;
