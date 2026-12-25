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

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 sm:pt-32 sm:pb-20 relative z-10">
        <div className="max-w-3xl flex flex-col">
          <motion.h1
            {...enter(0)}
            className="order-1 text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.1] text-navy-foreground"
          >
            Respond faster, follow up consistently, and turn more leads into customers.
          </motion.h1>

          <motion.p
            {...enter(0.15)}
            className="order-2 mt-5 sm:mt-6 text-lg sm:text-xl text-navy-foreground/70 max-w-2xl"
          >
            We help service businesses respond to new inquiries, follow up after missed calls, and see which leads need attention.
          </motion.p>

          {/* CTAs */}
          <motion.div
            {...enter(0.45)}
            className="order-3 sm:order-5 mt-5 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4"
          >
            <Link
              to="/assessment"
              className="inline-flex items-center justify-center text-center rounded-lg bg-primary px-5 sm:px-8 py-3.5 sm:py-4 text-sm font-semibold leading-snug text-primary-foreground shadow-[0_0_30px_hsl(var(--primary)/0.3)] hover:shadow-[0_0_40px_hsl(var(--primary)/0.4)] hover:scale-[1.03] transition-all duration-300"
            >
              Start Your Assessment
            </Link>
            <a
              href="#walkthrough-heading"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-navy-foreground/20 px-5 py-3.5 text-center text-sm font-semibold leading-snug text-navy-foreground hover:bg-navy-foreground/5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-navy"
            >
              See How an Inquiry Moves Through the System
              <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </motion.div>

          <motion.p
            {...enter(0.22)}
            className="order-5 sm:order-3 mt-4 sm:mt-3 text-base sm:text-lg text-navy-foreground/70 max-w-2xl"
          >
            Your team handles the conversations and decides what happens next.
          </motion.p>

          {/* Benefit pills */}
          <motion.div
            {...enter(0.3)}
            className="order-6 sm:order-4 mt-5 sm:mt-8 flex flex-col items-start sm:flex-row sm:flex-wrap gap-2 sm:gap-3"
          >
            {[
              { icon: Zap, label: "Improve lead capture" },
              { icon: Bot, label: "Follow up consistently" },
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

          <motion.div
            {...enter(0.6, 0)}
            className="order-4 sm:order-6 mt-4 sm:mt-6 flex w-full max-w-full items-center justify-between gap-6 sm:gap-4"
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
      </div>
    </section>
  );
};

export default HeartbeatHero;
