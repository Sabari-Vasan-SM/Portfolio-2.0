import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import ScrollFloat from "@/components/ScrollFloat";

const interests = [
  {
    title: "AI Integration, RAG & Orchestration",
    desc: "Architecting production LLM integrations, Retrieval-Augmented Generation (RAG) pipelines, vector search, Model Context Protocol (MCP) servers, and multi-agent orchestration systems.",
  },
  {
    title: "Forward Deployed Engineering (FDE) & Automation",
    desc: "Bridging engineering and real-world impact through rapid prototyping, AI workflow automation, event-driven pipelines, and shipping reliable end-to-end systems directly into production.",
  },
  {
    title: "Cross-Platform & DevOps Engineering",
    desc: "Building scalable Web, Mobile, and Desktop apps backed by CI/CD pipelines, Docker, Nginx, cloud deployments, and agentic coding workflows with Claude Code, Cursor, and Windsurf.",
  },
];

type StatItem = {
  label: string;
  value: number;
  suffix?: string;
  decimals?: number;
};

const stats: StatItem[] = [
  { label: "Technologies Used", value: 20, suffix: "+" },
  { label: "Projects Completed", value: 25, suffix: "+" },
  { label: "GitHub Repos", value: 85, suffix: "+" },
  { label: "Contributions", value: 940, suffix: "+" },
  { label: "Lines of Code Changed", value: 20.6, suffix: "M+", decimals: 1 },
];

const AnimatedCounter = ({
  target,
  inView,
  decimals = 0,
  suffix = "+",
}: {
  target: number;
  inView: boolean;
  decimals?: number;
  suffix?: string;
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) {
      setCount(0);
      return;
    }

    const duration = 1500;
    const startTime = performance.now();
    let frameId = 0;

    const animate = (timestamp: number) => {
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const factor = 10 ** decimals;
      setCount(Math.floor(progress * target * factor) / factor);

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    frameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameId);
  }, [inView, target, decimals]);

  return <span>{count.toFixed(decimals)}{suffix}</span>;
};

const AboutSection = () => {
  const ref = useRef(null);
  const statsRef = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-100px" });
  const statsInView = useInView(statsRef, { once: false, margin: "-20% 0px -20% 0px" });
  const [activeInterest, setActiveInterest] = useState(0);

  return (
    <section id="about" className="py-16 md:py-24 px-6 relative">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p
            className="text-terminal-dim text-xs tracking-widest mb-2 section-tag cursor-target inline-block"
            data-cursor-label="SECTION: ABOUT"
          >
            <span className="text-terminal-green">~/</span>about
          </p>
          <ScrollFloat
            containerClassName="text-3xl md:text-4xl font-bold mb-2 text-foreground cursor-target"
            data-cursor-label="CAREER OBJECTIVE"
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="center bottom+=50%"
            scrollEnd="bottom bottom-=40%"
            stagger={0.03}
          >
            Career Objective
          </ScrollFloat>
          <div className="text-muted-foreground text-sm max-w-3xl mb-12 leading-relaxed space-y-4">
            <p>
              I'm a Full Stack & AI Engineer operating with a Forward Deployed Engineer (FDE) mindset—building, integrating, and shipping production-ready AI and SaaS systems end-to-end, from responsive interfaces to resilient backend architectures.
            </p>
            <p>
              My core focus spans AI integration, Retrieval-Augmented Generation (RAG), multi-agent orchestration, and AI workflow automation—turning complex domain data and business processes into reliable, observable, and scalable products.
            </p>
            <p>
              Alongside building production AI systems, I leverage agentic engineering workflows and modern DevOps practices to move rapidly from discovery and architecture to live deployment—shipping software built to scale, not just "work."
            </p>
          </div>
        </motion.div>

        {/* Interest cards as toggles (horizontal swipe on mobile) */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 mb-12 md:grid md:grid-cols-3 md:gap-4 md:pb-0 md:mb-16 md:overflow-visible">
          {interests.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              onClick={() => setActiveInterest(i)}
              className={`snap-start shrink-0 w-[82%] sm:w-[68%] md:w-auto relative p-5 md:p-6 terminal-border rounded-xl cursor-pointer transition-all duration-300 ${activeInterest === i
                ? "bg-terminal-green/5 border-terminal-green/40"
                : "bg-card hover:bg-secondary/50"
                }`}
            >
              {/* Toggle indicator */}
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-3 h-3 rounded-full transition-colors ${activeInterest === i ? "bg-terminal-green animate-pulse-glow" : "bg-muted-foreground/30"
                  }`} />
                <span className="text-xs text-muted-foreground tracking-widest uppercase">
                  0{i + 1}
                </span>
              </div>
              <h3 className={`text-sm font-semibold mb-2 transition-colors ${activeInterest === i ? "text-terminal-green" : "text-foreground"
                }`}>
                {item.title}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={statsInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="p-5 terminal-border rounded-xl text-center bg-card"
            >
              <div className="text-3xl font-bold text-terminal-green text-glow mb-1">
                <AnimatedCounter target={s.value} inView={statsInView} decimals={s.decimals} suffix={s.suffix} />
              </div>
              <p className="text-xs text-muted-foreground tracking-wider">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
