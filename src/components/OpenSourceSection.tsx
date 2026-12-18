import { motion, useInView } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import { ExternalLink, GitPullRequest } from "lucide-react";
import ScrollFloat from "@/components/ScrollFloat";
import AccordionGallery, { type AccordionGalleryItem } from "@/components/AccordionGallery";
import { useIsMobile } from "@/hooks/use-mobile";

type PrLink = {
  label: string;
  url: string;
};

type ContributionHighlight = {
  category?: string;
  text: string;
  prs?: PrLink[];
};

type OpenSourceProject = {
  project: string;
  role: string;
  stack: string[];
  badge: string;
  summary: string;
  image: string;
  repoUrl?: string;
  highlights: ContributionHighlight[];
};

const contributions: OpenSourceProject[] = [
  {
    project: "Echo Music",
    role: "Open-Source Contributor",
    stack: ["Android", "Kotlin", "Jetpack Compose"],
    badge: "5 Merged PRs",
    image: "/echo_music_banner.png",
    repoUrl: "https://github.com/EchoMusicApp/Echo-Music",
    summary:
      "Contributed 5 merged pull requests resolving playback, audio matching, lyrics parsing, and UI layout bugs.",
    highlights: [
      {
        text: "Restored YouTube Music listening history sync by implementing PoToken retry and multi-client InnerTube fallbacks.",
      },
      {
        text: "Built a shared TrackMatcher with unit tests to validate title, artist, duration, and vocal-altering qualifiers (instrumental/karaoke) across external audio sources (JioSaavn, Monochrome, and add-ons).",
      },
      {
        text: "Fixed Jetpack Compose BottomSheet state invalidation and translation anchoring across screen rotations.",
      },
      {
        text: "Fixed Enhanced LRC word-sync ordering and multi-vocalist {agent} tag parsing for YouLyPlus and BetterLyrics providers.",
      },
    ],
  },
  {
    project: "Ente (ente/ente)",
    role: "Open-Source Contributor",
    stack: ["TypeScript", "IndexedDB", "Flutter", "Vitest", "ffmpeg.wasm"],
    badge: "Merged PRs",
    image: "/ente_banner.png",
    repoUrl: "https://github.com/ente/ente",
    summary:
      "Resolved large-library memory crashes, macOS FileProvider upload failures, ML sync disk overhead, and cross-platform sync bugs.",
    highlights: [
      {
        text: "Eliminated a V8 out-of-memory crash in Ente Photos Desktop during face clustering on large libraries (347k+ files) by replacing eager IndexedDB getAll() reads with cursor-based metadata streaming and windowed embedding loading.",
        prs: [
          { label: "PR #15334", url: "https://github.com/ente/ente/pull/15334" },
        ],
      },
      {
        text: "Fixed macOS FileProvider upload failures (Less chunks than expected) by streaming file hashes to completion instead of relying on stale pre-materialization chunk counts.",
        prs: [
          { label: "PR #15441", url: "https://github.com/ente/ente/pull/15441" },
        ],
      },
      {
        text: "Diagnosed and fixed ~1 GB/hour of redundant IndexedDB disk writes during periodic ML sync, ffmpeg.wasm worker crash recovery during batch video imports, and an Android trash-sync re-upload loop, with unit test coverage in Vitest and Flutter.",
      },
    ],
  },
  {
    project: "SpartanPort",
    role: "Open-Source Contributor",
    stack: ["C++", "Vulkan", "Performance & Stability"],
    badge: "9 Merged PRs",
    image: "/spartanport_banner.png",
    repoUrl: "https://github.com/FelipePrado0/SpartanPort",
    summary:
      "9 Merged Pull Requests addressing GPU memory crashes, shader caching bottlenecks, CPU stuttering, and audio decoding bugs.",
    highlights: [
      {
        category: "Performance & Storage",
        text: "Reduced HDD shader cache load times by replacing random disk reads with sorted, multi-threaded sequential prefetching; eliminated 75–80% CPU spikes and startup UI freezes during shader compilation; added a launcher option to skip startup pre-compilation.",
        prs: [
          { label: "PR #1434", url: "https://github.com/FelipePrado0/SpartanPort/pull/1434" },
          { label: "PR #1418", url: "https://github.com/FelipePrado0/SpartanPort/pull/1418" },
          { label: "PR #1420", url: "https://github.com/FelipePrado0/SpartanPort/pull/1420" },
          { label: "PR #1417", url: "https://github.com/FelipePrado0/SpartanPort/pull/1417" },
        ],
      },
      {
        category: "GPU & Memory Stability",
        text: "Fixed out-of-VRAM crashes on 2 GB GPUs and integrated graphics (APUs) by correcting texture garbage collection and implementing shared-memory fallbacks; resolved CPU/GPU texture readback race conditions.",
        prs: [
          { label: "PR #1419", url: "https://github.com/FelipePrado0/SpartanPort/pull/1419" },
          { label: "PR #1324", url: "https://github.com/FelipePrado0/SpartanPort/pull/1324" },
          { label: "PR #1323", url: "https://github.com/FelipePrado0/SpartanPort/pull/1323" },
          { label: "PR #1325", url: "https://github.com/FelipePrado0/SpartanPort/pull/1325" },
        ],
      },
      {
        category: "Audio Decoding",
        text: "Fixed mid-stream MP3 header false positives that caused cut-off dialogue in cutscenes.",
        prs: [
          { label: "PR #1101", url: "https://github.com/FelipePrado0/SpartanPort/pull/1101" },
        ],
      },
    ],
  },
];

const OpenSourceSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeIndex, setActiveIndex] = useState(1);
  const isMobile = useIsMobile();

  const galleryItems: AccordionGalleryItem[] = useMemo(
    () =>
      contributions.map((c) => ({
        image: c.image,
        label: `${c.project} — ${c.badge}`,
        link: c.repoUrl,
        alt: c.project,
      })),
    [],
  );

  const activeItem = contributions[activeIndex] ?? contributions[0];

  return (
    <section id="open-source" className="py-16 md:py-24 px-6" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p
            className="text-terminal-dim text-xs tracking-widest mb-2 section-tag cursor-target inline-block"
            data-cursor-label="SECTION: OPEN SOURCE"
          >
            <span className="text-terminal-green">~/</span>open-source
          </p>
          <ScrollFloat
            containerClassName="text-3xl md:text-4xl font-bold mb-3 text-foreground cursor-target"
            data-cursor-label="OPEN SOURCE CONTRIBUTIONS"
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="center bottom+=50%"
            scrollEnd="bottom bottom-=40%"
            stagger={0.03}
          >
            Open Source Contributions
          </ScrollFloat>
          <p className="text-muted-foreground text-sm max-w-2xl mb-10 leading-relaxed">
            Hover or click a repository panel below to inspect merged pull requests, performance optimizations, and cross-platform stability fixes.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="mb-8"
        >
          <AccordionGallery
            items={galleryItems}
            defaultIndex={1}
            expandRatio={0.52}
            trigger={isMobile ? "click" : "hover"}
            accentColor="#ffffff"
            overlayColor="#0b0b0c"
            textColor="#ffffff"
            grayscale
            showLabels
            duration={0.6}
            ease="power3.out"
            parallax={0.5}
            tilt={8}
            stagger={0.06}
            height={460}
            gap={10}
            radius={16}
            orientation="horizontal"
            onActiveChange={setActiveIndex}
          />
        </motion.div>

        {/* Active Contribution Details */}
        <motion.article
          key={activeItem.project}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="terminal-border rounded-xl bg-card p-6 hover:border-terminal-green/40 transition-colors"
        >
          <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 text-[10px] px-2 py-0.5 bg-terminal-green/10 text-terminal-green tracking-widest uppercase">
                  <GitPullRequest size={11} />
                  {activeItem.badge}
                </span>
                <span className="text-[10px] text-terminal-dim tracking-widest uppercase">
                  {activeItem.role}
                </span>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-foreground flex items-center gap-2">
                {activeItem.project}
                {activeItem.repoUrl && (
                  <a
                    href={activeItem.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-terminal-green transition-colors cursor-pointer"
                    aria-label={`Visit ${activeItem.project} repository`}
                  >
                    <ExternalLink size={15} />
                  </a>
                )}
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {activeItem.stack.map((tech) => (
                <span
                  key={tech}
                  className="text-[10px] px-2 py-0.5 terminal-border rounded-md bg-secondary/40 text-terminal-cyan tracking-wider"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
            {activeItem.summary}
          </p>

          <ul className="space-y-2.5 border-t border-border/60 pt-4">
            {activeItem.highlights.map((hl, hIdx) => (
              <li key={hIdx} className="text-xs text-muted-foreground leading-relaxed flex items-start gap-2.5">
                <span className="text-terminal-green mt-0.5 select-none">▸</span>
                <div className="flex-1">
                  {hl.category && (
                    <span className="text-foreground font-semibold mr-1.5">
                      {hl.category}:
                    </span>
                  )}
                  <span>{hl.text}</span>
                  {hl.prs && hl.prs.length > 0 && (
                    <span className="inline-flex flex-wrap items-center gap-1.5 ml-2 align-middle">
                      {hl.prs.map((pr) => (
                        <a
                          key={pr.label}
                          href={pr.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] terminal-border rounded-md bg-terminal-green/5 text-terminal-green hover:bg-terminal-green/15 transition-colors cursor-pointer"
                        >
                          {pr.label}
                          <ExternalLink size={9} />
                        </a>
                      ))}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </motion.article>
      </div>
    </section>
  );
};

export default OpenSourceSection;
