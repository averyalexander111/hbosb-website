import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const AILeadResponseSection = () => (
  <section className="bg-background pt-12 sm:pt-16" aria-labelledby="lead-system-heading">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="max-w-6xl mx-auto rounded-2xl border border-navy-foreground/10 bg-navy p-6 sm:p-8 lg:p-10"
      >
        <div className="grid md:grid-cols-2 gap-6 md:gap-12 items-center">
          <div>
            <p className="text-sm font-semibold text-[hsl(var(--signal))] mb-3">Lead response and follow-up</p>
            <h2 id="lead-system-heading" className="text-3xl lg:text-4xl font-bold text-navy-foreground leading-tight">
              AI Lead Conversion System
            </h2>
          </div>
          <div>
            <p className="text-base sm:text-lg leading-relaxed text-navy-foreground/80">
              We build a system around how your business receives inquiries and follows up. Your team can see which leads need a response, who owns the next step, and what to do next. We scope the work for your business and include documented handoff and training. Your team handles customer conversations, bookings, and dispatch.
            </p>
            <Link
              to="/leads"
              className="group mt-5 inline-flex items-center gap-2 text-base font-semibold text-navy-foreground underline decoration-2 underline-offset-4 decoration-primary hover:decoration-[hsl(var(--signal))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-navy rounded-sm"
            >
              See How the System Works
              <ArrowRight className="h-4 w-4 transition-transform motion-reduce:transition-none group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default AILeadResponseSection;
