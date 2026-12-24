import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";

const FAQSection = React.memo(() => {
  const faqs = [
    { question: "What is an AI Revenue System Assessment?", answer: "It’s a complimentary assessment of how your business receives, responds to, follows up with, and tracks inquiries. You’ll get initial findings on likely gaps and an appropriate next step. You can book an optional review to discuss your findings. No purchase is required." },
    { question: "What is the AI Lead Conversion System?", answer: "It helps service businesses respond to new inquiries, follow up after missed calls where that workflow is in scope, and see which leads need attention. We confirm the scope, price, and required operating costs in a written proposal. Implementation includes documented handoff and training. System Maintenance is optional." },
    { question: "Does this replace my staff?", answer: "No. HBOSB uses automation and AI to support repeatable parts of the process, such as intake, follow-up, routing, notifications, and tracking. Your team remains responsible for conversations, sales decisions, customer service, fulfillment, and situations that require human judgment." },
    { question: "How long does implementation take?", answer: "Timing is confirmed after we review scope, required access, lead sources, integrations, and dependencies. We do not quote a fixed timeline before that review." },
    { question: "Do I need special software to use AI automation?", answer: "We can often work with tools your business already uses, including CRM, scheduling, and communication platforms. We confirm compatibility and identify any additional software, subscriptions, or usage costs during scope review." },
    { question: "Can your systems integrate with my current tools?", answer: "Often, yes. We work with commonly used CRM, scheduling, and communication platforms. Which integrations are possible depends on what each platform supports, so we confirm compatibility during scope review before anything is promised." },
    { question: "What types of businesses do you work with?", answer: "We work with service-based businesses, multi-location teams, healthcare practices, professional services, and high-growth companies ready to scale their operations with AI." },
    { question: "How do you measure results?", answer: "We agree on the KPIs that matter to your business, then review the response, follow-up, booking, and outcome data your CRM and workflow tools make available. What can be measured depends on the supported stack and the data it exposes." },
    { question: "What data security measures do you use?", answer: "HBOSB follows least-privilege principles for sensitive technical access and avoids placing passwords, API secrets, private keys, authentication tokens, or sensitive client credentials in ordinary documentation. Additional security or compliance requirements are reviewed for the specific implementation." },
  ];

  // FAQ structured data is emitted only where these questions are visible,
  // built from the same list so the markup always matches the page.
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://heartbeatofsouthbay.com/#faq",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <section className="py-24 bg-navy">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="section-title text-navy-foreground">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-navy-foreground/60 max-w-2xl mx-auto">
            Everything you need to know about working with us.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-navy-foreground/10 rounded-lg px-5 data-[state=open]:border-l-[3px] data-[state=open]:border-l-primary data-[state=open]:bg-primary/[0.04] transition-all duration-200"
              >
                <AccordionTrigger className="text-left font-semibold text-navy-foreground hover:text-primary transition-colors py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-navy-foreground/60 leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
});

FAQSection.displayName = "FAQSection";

export default FAQSection;
