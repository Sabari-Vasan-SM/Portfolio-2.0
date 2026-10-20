import React, { useEffect } from "react";
import { X, Github, ExternalLink, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface ProjectData {
  title: string;
  image: string;
  description: string;
  fullDescription: string;
  technologies: string[];
  features?: string[];
  link?: string;
  appLink?: string;
  github?: string;
  category: string;
}

interface ProjectPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: ProjectData | null;
}

const ProjectPreviewModal: React.FC<ProjectPreviewModalProps> = ({ isOpen, onClose, project }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-black/75 backdrop-blur-md z-50"
            onClick={onClose}
          />

          {/* Full Screen Card Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 30 }}
            transition={{ duration: 0.35, type: "spring", stiffness: 320, damping: 28 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-8 pointer-events-none"
          >
            <div
              className="bg-background/95 backdrop-blur-xl border border-border/60 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden pointer-events-auto ring-1 ring-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header with Title and Close Button */}
              <div className="bg-background/90 border-b border-border/40 px-6 py-4 flex items-center justify-between sticky top-0 z-20 backdrop-blur-md">
                <div className="flex items-center gap-3 min-w-0 pr-4">
                  <span className="w-2.5 h-2.5 rounded-full bg-terminal-green animate-pulse flex-shrink-0" />
                  <h2 className="text-xl md:text-2xl font-bold text-foreground truncate">
                    {project.title}
                  </h2>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="hidden sm:inline-block text-xs font-mono text-muted-foreground/60 px-2 py-0.5 border border-border/40 rounded">
                    ESC
                  </span>
                  <button
                    onClick={onClose}
                    className="p-2 rounded-xl bg-muted/60 hover:bg-rose-500/20 hover:text-rose-400 text-muted-foreground transition-all duration-200 border border-border/40"
                    aria-label="Close card"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              {/* Scrollable Content Body */}
              <div className="p-6 md:p-8 space-y-6 overflow-y-auto flex-1 custom-scrollbar">
                {/* Hero Project Image with Badges */}
                <div className="relative w-full rounded-xl overflow-hidden border border-border/40 bg-muted/30 shadow-inner group">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full max-h-[420px] object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between flex-wrap gap-2">
                    <span className="px-3 py-1 bg-black/70 backdrop-blur-md text-terminal-green border border-terminal-green/30 rounded-full text-xs font-semibold tracking-wide">
                      {project.category}
                    </span>
                    <span className="text-xs font-mono text-white/70 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md">
                      Interactive Project File
                    </span>
                  </div>
                </div>

                {/* Overview */}
                <div className="space-y-2">
                  <h3 className="text-sm font-mono uppercase tracking-wider text-terminal-green">
                    // Overview
                  </h3>
                  <p className="text-foreground/90 leading-relaxed text-sm md:text-base font-sans">
                    {project.fullDescription || project.description}
                  </p>
                </div>

                {/* Technologies */}
                <div className="space-y-3">
                  <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground">
                    // Tech Stack & Frameworks
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 bg-muted/70 hover:bg-muted border border-border/50 text-foreground text-xs rounded-lg transition-colors font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                {project.features && project.features.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground">
                      // Core Capabilities & Features
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {project.features.map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 p-2.5 rounded-lg bg-muted/20 border border-border/30"
                        >
                          <span className="text-terminal-green font-mono text-xs mt-0.5">✦</span>
                          <span className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Footer Actions */}
              <div className="bg-background/90 border-t border-border/40 px-6 py-4 flex flex-wrap items-center justify-between gap-3 sticky bottom-0 z-20 backdrop-blur-md">
                <button
                  onClick={onClose}
                  className="px-4 py-2.5 text-xs sm:text-sm text-muted-foreground hover:text-foreground rounded-lg transition-colors"
                >
                  Close Card
                </button>

                <div className="flex items-center gap-3 flex-wrap">
                  {project.github && project.github !== "#" && project.github.trim() !== "" && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2.5 bg-muted/80 hover:bg-muted text-foreground border border-border/50 rounded-xl transition-all duration-200 font-medium text-xs sm:text-sm"
                    >
                      <Github size={16} />
                      View Source
                    </a>
                  )}

                  {project.appLink && project.appLink !== "#" && (
                    <a
                      href={project.appLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2.5 bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-400 border border-cyan-500/30 rounded-xl transition-all duration-200 font-medium text-xs sm:text-sm"
                    >
                      <ExternalLink size={16} />
                      Admin Dashboard
                    </a>
                  )}

                  {project.link && project.link !== "#" && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 bg-terminal-green/20 hover:bg-terminal-green/30 text-terminal-green border border-terminal-green/40 rounded-xl transition-all duration-200 font-semibold text-xs sm:text-sm shadow-sm"
                    >
                      <span>{project.appLink ? "Launch Site" : "Open Live Project"}</span>
                      <ArrowRight size={16} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProjectPreviewModal;
