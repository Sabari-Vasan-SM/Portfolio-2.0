import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const SplashScreen = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 2000);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background px-6 font-mono select-none"
          aria-label="Loading portfolio"
        >
          {/* Subtle radial glow */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(120_100%_50%_/_0.07)_0%,transparent_60%)]" />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="relative z-10 w-full max-w-sm space-y-5 text-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-terminal-green/30 bg-terminal-green/5 px-3 py-1 text-[11px] tracking-widest text-terminal-green uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-terminal-green animate-pulse" />
              <span>sabari.me</span>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Sabarivasan <span className="text-terminal-green text-glow">SM</span>
              </h1>
              <p className="mt-1.5 text-xs tracking-widest text-muted-foreground uppercase">
                Full Stack &amp; AI Engineer · FDE
              </p>
            </div>

            {/* 2-second progress bar */}
            <div className="mx-auto w-full max-w-[240px] space-y-2">
              <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1.85, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "left" }}
                  className="h-full w-full bg-terminal-green shadow-[0_0_12px_hsl(120_100%_50%_/_0.6)]"
                />
              </div>
              <p className="text-[10px] tracking-widest text-terminal-dim">
                &gt; initializing workspace...
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
