import React, { useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { Zap, TrendingUp, Bot, Pause, Play, ArrowDown } from "lucide-react";
import HeroNetwork from "./HeroNetwork";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const subscribeReducedMotion = (onChange: () => void) => {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};
const getReducedMotion = () => window.matchMedia(reducedMotionQuery).matches;
const getServerReducedMotion = () => false;

const HeartbeatHero = () => {
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, getServerReducedMotion);
  const [paused, setPaused] = useState(false);
  // Under reduced motion, content renders immediately without entrance movement.
  const enter = (delay: number, y = 20) =>
    reducedMotion
      ? { initial: false as const }
      : { initial: { opacity: 0, y }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay } };
  return (
    <section className="relative flex items-center overflow-hidden bg-navy">
      {/* Gradient mesh background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-light to-navy" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      </div>

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--navy-foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--navy-foreground)) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Decorative connected network */}
      <HeroNetwork animate={!reducedMotion} paused={paused} />

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-b from-transparent to-background pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 relative z-10">
        <div className="max-w-3xl">
          <motion.h1
            {...enter(0)}
            className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.1] text-navy-foreground"
          >
            Respond faster and follow up on the leads you already have.
          </motion.h1>

          <motion.p
            {...enter(0.15)}
            className="mt-6 text-lg sm:text-xl text-navy-foreground/70 max-w-2xl"
          >
            We help service businesses respond to new inquiries, follow up after missed calls, and see which leads need attention.
          </motion.p>

          <motion.p
            {...enter(0.22)}
            className="mt-3 text-base sm:text-lg text-navy-foreground/50 max-w-2xl"
          >
            Your team handles the conversations and decides what happens next.
          </motion.p>

          {/* Benefit pills */}
          <motion.div
            {...enter(0.3)}
            className="mt-8 flex flex-wrap gap-3"
          >
            {[
              { icon: Zap, label: "Improve lead capture" },
              { icon: Bot, label: "Automate follow-up" },
              { icon: TrendingUp, label: "Improve pipeline visibility" },
            ].map((item) => (
              <span
                key={item.label}
                className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-4 py-2 text-sm text-navy-foreground/90"
              >
                <item.icon className="w-4 h-4 text-primary" />
                {item.label}
              </span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            {...enter(0.45)}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <Link
              to="/assessment"
              className="inline-flex items-center justify-center text-center rounded-lg bg-primary px-5 sm:px-8 py-3.5 sm:py-4 text-sm font-semibold leading-snug text-primary-foreground shadow-[0_0_30px_hsl(var(--primary)/0.3)] hover:shadow-[0_0_40px_hsl(var(--primary)/0.4)] hover:scale-[1.03] transition-all duration-300"
            >
              Start Your Free Assessment
            </Link>
            <Link
              to="/roi"
              className="inline-flex items-center justify-center rounded-lg border border-navy-foreground/20 px-6 py-3.5 text-sm font-semibold text-navy-foreground hover:bg-navy-foreground/5 transition-all duration-200"
            >
              Calculate Your Potential ROI
            </Link>
          </motion.div>

          <motion.div {...enter(0.55, 0)} className="mt-5">
            <a
              href="#walkthrough-heading"
              className="inline-flex items-center gap-2 text-sm text-navy-foreground/70 underline underline-offset-4 decoration-navy-foreground/30 hover:text-navy-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-navy rounded-sm"
            >
              See a sample inquiry in action
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </motion.div>

        </div>

        <motion.div
          {...enter(0.6, 0)}
          className="mt-6 flex w-fit sm:w-full max-w-full items-center gap-4 sm:justify-between"
        >
          <p className="min-w-0 text-sm text-navy-foreground/60">
            Complimentary assessment · No commitment required
          </p>
          {!reducedMotion && (
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              aria-label={paused ? "Play background animation" : "Pause background animation"}
              title={paused ? "Play background animation" : "Pause background animation"}
              className="shrink-0 h-10 w-10 lg:h-9 lg:w-9 rounded-full border-navy-foreground/30 bg-navy/60 p-0 text-navy-foreground/80 hover:bg-navy-light hover:text-navy-foreground hover:border-navy-foreground/50 focus-visible:ring-primary focus-visible:ring-offset-navy"
            >
              {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
            </Button>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default HeartbeatHero;
