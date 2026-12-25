import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const steps = [
  {
    num: "01",
    title: "Start with the free assessment",
    desc: "Share how you handle inquiries and get initial findings on response, follow-up, tracking, and handoff.",
  },
  {
    num: "02",
    title: "Choose the next step",
    desc: "An optional assessment review can clarify what needs attention. Already know what needs to change? Contact us to discuss implementation scoping. When deeper discovery is needed, we may recommend the paid Business Systems Audit & AI Blueprint.",
  },
  {
    num: "03",
    title: "Review your proposal",
    desc: "If implementation is a fit, we put the scope, price, responsibilities, and required operating costs in writing before you decide. Implementation includes documented handoff and training. Ongoing support is optional.",
  },
];

const ImplementationSection = () => (
  <section className="py-14 sm:py-16 bg-background" aria-labelledby="getting-started-heading">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto border-t border-foreground/15 pt-12">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-10">
          <h2 id="getting-started-heading" className="section-title text-foreground max-w-3xl">
            How We Put Your System in Place
          </h2>
        </div>
        <ol className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <motion.li
              key={step.num}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="border-l-2 border-primary/30 pl-5"
            >
              <span className="text-sm font-semibold text-primary">{step.num}</span>
              <h3 className="text-lg font-semibold text-foreground mt-2 mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
            </motion.li>
          ))}
        </ol>
        <div className="mt-10 sm:mt-12 flex justify-center">
          <Button asChild className="max-w-full justify-center h-auto px-6 py-3 border-glow-spin rounded-lg">
            <Link to="/assessment">
              Start Your Assessment
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  </section>
);

export default ImplementationSection;
