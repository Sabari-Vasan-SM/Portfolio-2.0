import { motion, useInView } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import BlurText from "@/components/BlurText";
import AgentRelay, { type RelayAgent } from "@/components/AgentRelay";
import ActivityRibbon, { type ActivityPoint } from "@/components/ActivityRibbon";

const experiences = [
  {
    id: "harvee",
    role: "Full Stack Developer (FDE)",
    company: "Harvee Designs",
    location: "Coimbatore",
    duration: "Currently",
    type: "Full Time",
    color: "#22c55e",
    summary:
      "Architecting and deploying AI-integrated SaaS products end-to-end—implementing RAG pipelines, multi-agent orchestration, AI workflow automation, and scalable full-stack systems.",
  },
  {
    id: "internpe",
    role: "Web Developer Intern",
    company: "InternPe",
    location: "Remote",
    duration: "1 Month",
    type: "Internship",
    color: "#22d3ee",
    summary:
      "Built responsive web interfaces and interactive frontend components, collaborating remotely on real-world web development tasks.",
  },
  {
    id: "nxtgen",
    role: "Internet Of Things Intern",
    company: "Nxt Gen Instruments",
    location: "Erode",
    duration: "1 Month",
    type: "Internship",
    color: "#e4e4e7",
    summary:
      "Worked hands-on with embedded sensors, hardware interfacing, and real-time IoT data collection pipelines.",
  },
];

const education = [
  { degree: "SSLC", institution: "Govt Boys Hr. Sec. School", score: "68%", year: "2019" },
  { degree: "HSLC", institution: "SVV Hr. Sec. School", score: "86%", year: "2021" },
  { degree: "Diploma - Mechanical", institution: "Sakthi Institute Of Technology", score: "85%", year: "2023" },
  { degree: "B.Tech - IT", institution: "Kongu Engineering College", score: "70.2% (7.02 CGPA)", year: "2026" },
];

// Organic, irregular bullish curve whose milestone points match each exact score
const bullishSeries: { label: string; value: number; eduIndex: number }[] = [
  { label: "2019", value: 68, eduIndex: 0 },
  { label: "2019", value: 74, eduIndex: 0 },
  { label: "2019", value: 63, eduIndex: 0 },
  { label: "2020", value: 79, eduIndex: 0 },
  { label: "2020", value: 72, eduIndex: 0 },
  { label: "2020", value: 82, eduIndex: 0 },
  { label: "2021", value: 77, eduIndex: 1 },
  { label: "2021", value: 86, eduIndex: 1 },
  { label: "2021", value: 81, eduIndex: 1 },
  { label: "2022", value: 89, eduIndex: 1 },
  { label: "2022", value: 76, eduIndex: 1 },
  { label: "2022", value: 83, eduIndex: 1 },
  { label: "2023", value: 78, eduIndex: 2 },
  { label: "2023", value: 85, eduIndex: 2 },
  { label: "2023", value: 91, eduIndex: 2 },
  { label: "2024", value: 84, eduIndex: 2 },
  { label: "2024", value: 94, eduIndex: 2 },
  { label: "2024", value: 88, eduIndex: 2 },
  { label: "2025", value: 79, eduIndex: 3 },
  { label: "2025", value: 86, eduIndex: 3 },
  { label: "2025", value: 75, eduIndex: 3 },
  { label: "2026", value: 82, eduIndex: 3 },
  { label: "2026", value: 74, eduIndex: 3 },
  { label: "2026", value: 70.2, eduIndex: 3 },
];

const milestonePointIndices = [0, 7, 13, 23];

const ExperienceSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeExpId, setActiveExpId] = useState(experiences[0].id);
  const [activePointIdx, setActivePointIdx] = useState(milestonePointIndices[milestonePointIndices.length - 1]);

  const educationData: ActivityPoint[] = useMemo(
    () => bullishSeries.map((pt) => ({ label: pt.label, value: pt.value })),
    [],
  );

  const activeEduIdx = bullishSeries[activePointIdx]?.eduIndex ?? 0;
  const activeEdu = education[activeEduIdx] ?? education[education.length - 1];

  useEffect(() => {
    const expTimer = window.setInterval(() => {
      setActiveExpId((prev) => {
        const idx = experiences.findIndex((e) => e.id === prev);
        return experiences[(idx + 1) % experiences.length].id;
      });
    }, 1000);

    const eduTimer = window.setInterval(() => {
      setActivePointIdx((prev) => {
        const currentMilestone = milestonePointIndices.indexOf(prev);
        const nextMilestone = currentMilestone === -1 ? 0 : (currentMilestone + 1) % milestonePointIndices.length;
        return milestonePointIndices[nextMilestone];
      });
    }, 1000);

    return () => {
      window.clearInterval(expTimer);
      window.clearInterval(eduTimer);
    };
  }, []);

  const relayAgents: RelayAgent[] = useMemo(
    () =>
      experiences.map((exp) => ({
        id: exp.id,
        name: exp.company,
        task: `${exp.role} · ${exp.duration}`,
        color: exp.color,
      })),
    [],
  );

  const activeExp = experiences.find((e) => e.id === activeExpId) ?? experiences[0];

  return (
    <section id="experience" className="py-16 md:py-24 px-6" ref={ref}>
      <div className="max-w-5xl mx-auto">
        {/* Experience */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}>
          <p
            className="text-terminal-dim text-xs tracking-widest mb-2 section-tag cursor-target inline-block"
            data-cursor-label="SECTION: EXPERIENCE"
          >
            <span className="text-terminal-green">~/</span>experience
          </p>
          <BlurText
            text="Professional Journey"
            as="h2"
            effect="blur"
            animateBy="words"
            direction="top"
            delay={120}
            stepDuration={0.35}
            blur={10}
            distance={40}
            className="text-3xl md:text-4xl font-bold mb-10 text-foreground"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14 md:mb-20 grid gap-6 md:gap-8 md:grid-cols-[auto_1fr] items-center"
        >
          <div className="w-full min-w-0 flex justify-center md:justify-start">
            <AgentRelay
              agents={relayAgents}
              value={activeExpId}
              onChange={setActiveExpId}
              label="Journey"
              width="min(100%, 490px)"
              spacing={12}
              duration={520}
              colored={false}
            />
          </div>

          <motion.div
            key={activeExp.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="terminal-border rounded-xl p-5 md:p-6 bg-card hover:border-terminal-green/40 transition-colors min-w-0"
          >
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span
                className={`text-[10px] px-2.5 py-0.5 rounded-md tracking-widest uppercase ${
                  activeExp.type === "Full Time"
                    ? "bg-terminal-green/10 text-terminal-green"
                    : "bg-secondary text-muted-foreground"
                }`}
              >
                {activeExp.type}
              </span>
              <span className="text-xs text-muted-foreground">{activeExp.duration}</span>
            </div>
            <h3 className="text-lg md:text-xl font-semibold text-foreground">{activeExp.role}</h3>
            <p className="text-xs text-terminal-cyan mt-1">
              {activeExp.company} · {activeExp.location}
            </p>
            <p className="text-xs md:text-sm text-muted-foreground mt-3 leading-relaxed">
              {activeExp.summary}
            </p>
          </motion.div>
        </motion.div>

        {/* Education */}
        <motion.div id="education" initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 }}>
          <p className="text-terminal-dim text-xs tracking-widest mb-2">
            <span className="text-terminal-green">~/</span>education
          </p>
          <BlurText
            text="Education"
            as="h2"
            effect="blur"
            animateBy="words"
            direction="top"
            delay={120}
            stepDuration={0.35}
            blur={10}
            distance={40}
            className="text-3xl md:text-4xl font-bold mb-10 text-foreground"
          />
        </motion.div>

        <div className="terminal-border rounded-xl bg-card p-6 md:p-8">
          <div className="grid gap-8 md:grid-cols-[1.15fr_1fr] items-center">
            <ActivityRibbon
              label="Academic Progression"
              unit="%"
              data={educationData}
              index={activePointIdx}
              onIndexChange={(idx) => setActivePointIdx(idx)}
              formatValue={(v) => (Number.isInteger(v) ? String(v) : v.toFixed(1))}
              color="#fafafa"
              width="100%"
              height={120}
              rounded
              showGrid
              showDelta
              rangeIndices={milestonePointIndices}
              className="!bg-transparent !shadow-none !p-0 !rounded-none"
            />

            <div className="md:border-l md:border-border/60 md:pl-8 space-y-5">
              <motion.div
                key={activeEdu.year}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center rounded-full border border-terminal-green/35 bg-secondary/40 px-3 py-1 text-xs text-muted-foreground">
                    <span className="mr-1 text-terminal-green">*</span>
                    {activeEdu.year}
                  </span>
                  <span className="text-xs font-semibold text-terminal-cyan">{activeEdu.score}</span>
                </div>
                <h3 className="text-xl font-bold text-foreground">{activeEdu.degree}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{activeEdu.institution}</p>
              </motion.div>

              <div className="flex flex-wrap gap-2 pt-3 border-t border-border/60">
                {education.map((edu, idx) => (
                  <button
                    key={edu.year}
                    type="button"
                    onClick={() => setActivePointIdx(milestonePointIndices[idx])}
                    className={`px-2.5 py-1 text-[11px] rounded-lg border transition-colors cursor-pointer ${
                      activeEduIdx === idx
                        ? "border-terminal-green/50 bg-terminal-green/10 text-terminal-green"
                        : "border-white/10 bg-background/50 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {edu.year} · {edu.degree}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
