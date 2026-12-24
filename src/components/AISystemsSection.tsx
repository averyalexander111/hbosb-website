import React from "react";
import { motion } from "framer-motion";
import { Globe, MessageSquare, Workflow } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Website Intake & Inquiry Forms",
    desc: "We can connect website forms and other approved inquiry sources to your lead-handling workflow so requests reach the right people.",
    accent: "bg-primary text-primary-foreground",
  },
  {
    icon: MessageSquare,
    title: "Lead Response & CRM",
    desc: "We connect inquiry response, missed-call follow-up, and lead tracking so your team can see who needs attention and what happens next.",
    accent: "bg-navy text-navy-foreground",
  },
  {
    icon: Workflow,
    title: "Workflow Automation & Reporting",
    desc: "We connect the tools your team uses, organize handoffs, and bring available system data into reports you can review.",
    callout: {
      heading: "Need inbound or outbound AI calling?",
      desc: "We can review and scope AI voice for answering incoming calls or making outbound calls as part of a broader implementation.",
    },
    accent: "bg-primary/10 text-primary",
  },
];

const AISystemsSection = () => (
  <section className="bg-background py-14 sm:py-16 lg:py-20" aria-labelledby="capabilities-heading">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          id="capabilities-heading"
          className="section-title text-foreground mb-8 sm:mb-10"
        >
          What We Can Build Around Your Workflow
        </motion.h2>
        <div className="border-t border-foreground/15">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="grid grid-cols-[3rem_minmax(0,1fr)] md:grid-cols-[3rem_minmax(0,0.9fr)_minmax(0,1.1fr)] gap-x-5 gap-y-2 sm:gap-x-7 py-6 sm:py-8 border-b border-foreground/15 items-start md:items-center"
            >
              <span className={`row-span-2 md:row-span-1 flex h-12 w-12 items-center justify-center rounded-lg ${service.accent}`}>
                <service.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="text-xl sm:text-2xl font-semibold text-foreground leading-snug">{service.title}</h3>
              <div className="col-start-2 md:col-start-3 text-base text-muted-foreground leading-relaxed">
                <p>{service.desc}</p>
                {service.callout && (
                  <div className="mt-4 text-sm leading-relaxed">
                    <h4 className="font-semibold text-foreground">{service.callout.heading}</h4>
                    <p className="mt-1">{service.callout.desc}</p>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
        <p className="mt-6 text-base text-muted-foreground leading-relaxed">
          Already know where inquiries or handoffs are getting stuck?{" "}
          <a
            href="#consultation"
            className="font-medium text-primary underline underline-offset-4 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
          >
            Get in touch
          </a>
          .
        </p>
      </div>
    </div>
  </section>
);

export default AISystemsSection;
