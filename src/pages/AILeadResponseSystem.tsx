import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  PhoneOff,
  Clock,
  Repeat,
  FolderSearch,
  EyeOff,
  Inbox,
  CheckCircle2,
  ArrowRight,
  Compass,
  ClipboardList,
} from "lucide-react";
import HeartbeatNavbar from "@/components/HeartbeatNavbar";
import HeartbeatFooter from "@/components/HeartbeatFooter";
import SEOHead from "@/components/SEOHead";
import ConnectSection from "@/components/ConnectSection";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import SystemWalkthroughSection from "@/components/SystemWalkthroughSection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const IMPLEMENTATION_REVIEW_URL = "https://cal.com/hbosb/lead-conversion-proposal-review";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: "easeOut" as const } },
};

const problems = [
  { icon: PhoneOff, text: "A potential customer calls and no one is able to answer." },
  { icon: Inbox, text: "A form comes in while the team is busy with work already in progress." },
  { icon: Clock, text: "Follow-up depends on who remembers to do it." },
  { icon: Repeat, text: "A lead is contacted once and then disappears." },
  { icon: FolderSearch, text: "There is no clear picture of what happened after an inquiry arrived." },
];

const clientResponsibilities = [
  "Providing the access required for implementation and any elected maintenance",
  "Providing accurate hours, services, and booking rules",
  "Approving messaging and escalation rules",
  "Maintaining a responsible internal point of contact",
  "Responding to opportunities that require human attention",
  "Handling customer conversations, bookings, dispatch, and sales decisions",
  "Fulfilling the service that is sold",
  "Maintaining the capacity to serve the work that comes in",
  "Informing HBOSB of material changes to process, personnel, or lead sources",
];

const goodFit = [
  "The business receives consistent inbound calls or form inquiries",
  "Response speed meaningfully affects whether the work is won",
  "Calls are sometimes missed or follow-up is inconsistent",
  "Leads arrive through more than one entry point",
  "A customer is worth enough that better handling matters",
  "The owner wants clearer visibility in a CRM",
  "The team has the capacity to serve additional work",
  "The team is willing to follow an agreed process",
];

const poorFit = [
  "There is little inbound demand today",
  "Recovering additional leads would have limited economic value",
  "There is no capacity to handle more work",
  "The expectation is that automation will replace the sales or service team",
  "The team is unwilling to respond to opportunities that require human attention",
  "The business needs staffed emergency dispatch or continuous human answering as a standard part of the service",
];

const faqs = [
  {
    q: "What does the system actually do?",
    a: "It helps your team respond to inquiries, follow up, and see who owns the next action. Depending on scope, it can connect approved lead sources to your CRM, acknowledge inquiries, notify your team, or follow up after missed calls. Implementation includes documented handoff and training.",
  },
  {
    q: "Does this replace my staff?",
    a: "No. The system supports how inquiries are handled. Customer conversations, bookings, dispatch, sales decisions, escalations, customer service, and fulfillment remain with your team.",
  },
  {
    q: "Does HBOSB guarantee every lead is contacted instantly?",
    a: "No. We do not guarantee a specific response time or a specific conversion outcome. The system is designed to make response and follow-up more consistent than a manual process, within the workflows that are approved and the platforms that support them.",
  },
  {
    q: "Can AI voice be part of the system?",
    a: "We review and scope AI voice separately when it fits the use case and the required tools, permissions, and fallback process are in place.",
  },
  {
    q: "Does HBOSB provide human emergency dispatch?",
    a: "No. The system does not provide staffed emergency dispatch or continuous human answering.",
  },
  {
    q: "What can System Maintenance include?",
    a: "Optional maintenance can include health checks, troubleshooting, or routine repairs to the installed system. The quote spells out what’s included. Ongoing operation, broader optimization, and new work are scoped separately.",
  },
  {
    q: "Do we have to elect maintenance?",
    a: "System Maintenance is optional. We provide documented handoff and training as part of implementation and identify any tools or services your system needs to keep running.",
  },
  {
    q: "How are software and usage costs handled?",
    a: "The written proposal identifies required software, hosting, subscriptions, and usage costs, including what is included and what is billed separately.",
  },
  {
    q: "We have several locations or Google Business Profile listings. Does that change anything?",
    a: "We review how inquiries enter and move across your locations or listings, including routing, access, and reporting. Where the setup needs expanded scope, we review it as a Multi-Listing Lead Conversion System.",
  },
  {
    q: "How long does implementation take?",
    a: "Timing is confirmed after we review scope, required access, lead sources, integrations, and dependencies. We do not quote a fixed timeline before that review.",
  },
  {
    q: "How much does implementation cost?",
    a: "Your implementation price depends on the scope we confirm for your business. You’ll see the implementation price and required operating costs in your written proposal before deciding whether to proceed.",
  },
];

/* Reusable navy section background with blur orbs */
const NavySectionBg = () => (
  <>
    <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-light to-navy" />
    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
    <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
  </>
);

const AILeadResponseSystem = () => {
  return (
    <div className="min-h-screen">
      <main className="bg-background">
        <SEOHead
          title="AI Lead Conversion System | Heartbeat of South Bay"
          description="A lead-response system scoped for your business, with a written implementation proposal, documented handoff and training, and optional ongoing support."
        />
        <HeartbeatNavbar />

        {/* Hero — navy */}
        <section className="relative overflow-hidden bg-navy pt-32 pb-20 md:pt-40 md:pb-24">
          <NavySectionBg />
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: `linear-gradient(hsl(var(--navy-foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--navy-foreground)) 1px, transparent 1px)`,
              backgroundSize: "60px 60px",
            }}
          />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-background pointer-events-none" />

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="max-w-4xl mx-auto text-center"
            >
              <motion.div variants={fadeUp}>
                <span className="inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium bg-primary/10 text-primary border border-primary/20">
                  AI Lead Conversion System
                </span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="mt-6 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-navy-foreground"
              >
                Your Leads Shouldn't Depend on Someone Remembering to Follow Up
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-6 text-lg text-navy-foreground/70 leading-relaxed max-w-3xl mx-auto"
              >
                When inquiries come in, slow response, missed calls, inconsistent follow-up, and poor pipeline visibility can turn real opportunities into lost business. The AI Lead Conversion System gives service businesses a structured system for responding to new inquiries, recovering missed calls, following up consistently, tracking opportunities, and guiding prospects toward the appropriate next step.
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="mt-4 text-base text-navy-foreground/50 leading-relaxed max-w-3xl mx-auto"
              >
                No new ad campaign required. Start by improving how the opportunities you already generate are handled.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Link
                  to="/assessment"
                  className="group inline-flex items-center justify-center gap-2 text-center rounded-lg bg-primary px-8 py-4 text-sm sm:text-base font-semibold leading-snug text-primary-foreground border-glow-spin hover:shadow-[0_0_40px_hsl(var(--primary)/0.4)] hover:scale-[1.03] transition-[transform] duration-300"
                >
                  Start Your Free Assessment
                  <ArrowRight className="w-5 h-5 flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <a
                  href={IMPLEMENTATION_REVIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center text-center rounded-lg border border-navy-foreground/20 px-8 py-4 text-sm sm:text-base font-semibold leading-snug text-navy-foreground hover:bg-navy-foreground/5 transition-colors duration-200"
                >
                  Book a Complimentary Implementation Review
                </a>
              </motion.div>

              <motion.p variants={fadeUp} className="mt-6 text-sm text-navy-foreground/40">
                Already know what needs to change? We can review your lead flow, confirm what’s feasible, and discuss the next step.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Problem */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <h2 className="section-title text-foreground">
                Leads Can Slip Through the Cracks Even When Demand Is Already There
              </h2>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
              className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto"
            >
              {problems.map((item) => (
                <motion.div
                  key={item.text}
                  variants={scaleIn}
                  className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-border hover:shadow-elegant-hover transition-[box-shadow] duration-300 w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              className="text-center text-muted-foreground max-w-3xl mx-auto mt-10 leading-relaxed"
            >
              Sometimes the missing piece is a reliable system for response, follow-up, tracking, and handoff. That is what the AI Lead Conversion System is designed to improve.
            </motion.p>
          </div>
        </section>

        {/* How it works — navy illustrative walkthrough */}
        <section className="py-20 relative overflow-hidden bg-navy">
          <NavySectionBg />
          <div className="relative z-10">
            <SystemWalkthroughSection
              variant="navy"
              heading="A Clearer Path From Inquiry to Next Step"
              showScopeNotes
            />
          </div>
        </section>

        {/* Positioning */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              className="text-center"
            >
              <h2 className="section-title text-foreground">
                This Is Not an Ad Campaign. It Is Lead-Response Infrastructure.
              </h2>
              <div className="mt-6 space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  The AI Lead Conversion System is designed for businesses that are already generating inquiries and need a more reliable way to respond to them, follow up with them, and keep track of them.
                </p>
                <p>
                  We build the system around the way your team handles inquiries. Depending on what fits, that can include lead intake, acknowledgments, routing, missed-call follow-up, or CRM tracking. We confirm the work in your proposal and include documented handoff and training.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Implementation proposal + optional support — navy */}
        <section className="py-20 relative overflow-hidden bg-navy">
          <NavySectionBg />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl relative z-10">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
              className="grid lg:grid-cols-2 gap-6 lg:gap-8"
            >
              <motion.div
                variants={scaleIn}
                className="p-8 sm:p-10 rounded-2xl bg-navy-light/50 border border-navy-foreground/10 backdrop-blur-sm"
              >
                <h2 className="text-2xl sm:text-3xl font-bold text-navy-foreground">
                  Your Implementation Proposal
                </h2>
                <div className="mt-5 space-y-4 text-base text-navy-foreground/70 leading-relaxed">
                  <p>
                    We start by reviewing where inquiries get stuck, which tools you use, and who handles each step. If we can help, we send a written proposal with the scope, implementation price, responsibilities, and required software, hosting, subscriptions, or usage costs before you decide. Implementation includes documented handoff and training.
                  </p>
                  <p>
                    If you have several locations or listings, need complex integrations, or are considering AI voice, we review those requirements separately.
                  </p>
                </div>
              </motion.div>

              <motion.div
                variants={scaleIn}
                className="p-8 sm:p-10 rounded-2xl bg-navy-light/50 border border-navy-foreground/10 backdrop-blur-sm"
              >
                <h2 className="text-2xl sm:text-3xl font-bold text-navy-foreground">
                  Optional Support After Launch
                </h2>
                <div className="mt-5 space-y-4 text-base text-navy-foreground/70 leading-relaxed">
                  <p>
                    If you’d like help keeping your installed system working, we can quote optional System Maintenance based on what it needs. Maintenance may include health checks, troubleshooting, or routine fixes within the agreed scope. If you need ongoing help operating the system or reviewing its performance and prioritizing improvements, we can scope and quote management or optimization separately.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Human responsibilities */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              className="text-center mb-10"
            >
              <h2 className="section-title text-foreground">
                The System Supports Your Team. It Does Not Replace Your Team.
              </h2>
              <p className="section-subtitle mx-auto mt-4">
                HBOSB implements the agreed system with documented handoff and training. If elected, maintenance supports the installed workflows and supported integrations. Your team remains responsible for customer conversations, bookings, and dispatch.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
              className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto"
            >
              {clientResponsibilities.map((item) => (
                <motion.div
                  key={item}
                  variants={fadeUp}
                  className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border w-full sm:w-[calc((100%-1rem)/2)]"
                >
                  <ClipboardList className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                  <span className="text-sm text-muted-foreground leading-relaxed">{item}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              className="text-center text-muted-foreground max-w-2xl mx-auto mt-10 leading-relaxed"
            >
              The system can support how opportunities are handled. It cannot replace strong sales execution, customer service, fulfillment, or business operations.
            </motion.p>
          </div>
        </section>

        {/* Qualification */}
        <section className="py-20 relative overflow-hidden bg-navy">
          <NavySectionBg />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl relative z-10">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <h2 className="section-title text-navy-foreground">
                Is the AI Lead Conversion System a Good Fit?
              </h2>
              <p className="section-subtitle mx-auto mt-4 !text-navy-foreground/70">
                It is designed for businesses that already have real inbound opportunities and need those opportunities handled more reliably.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={scaleIn}
                className="p-8 rounded-2xl bg-navy-light/50 border border-navy-foreground/10 backdrop-blur-sm"
              >
                <h3 className="text-lg font-semibold text-navy-foreground mb-5">Often a good fit</h3>
                <ul className="space-y-3">
                  {goodFit.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                      <span className="text-sm text-navy-foreground/70 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={scaleIn}
                className="p-8 rounded-2xl bg-navy-light/50 border border-navy-foreground/10 backdrop-blur-sm"
              >
                <h3 className="text-lg font-semibold text-navy-foreground mb-5">Often not a good fit</h3>
                <ul className="space-y-3">
                  {poorFit.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <EyeOff className="w-4 h-4 text-navy-foreground/50 flex-shrink-0 mt-1" />
                      <span className="text-sm text-navy-foreground/70 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Final conversion */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
            >
              <div className="w-12 h-1 rounded-full bg-primary mx-auto mb-8" />
              <h2 className="section-title text-foreground">
                Start With the Lead Flow You Already Have
              </h2>
              <div className="mt-6 space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Start with the complimentary AI Revenue System Assessment if you want initial findings. If you already know where leads are getting stuck, book a complimentary implementation review to discuss the problem, feasibility, and what a proposal would cover.
                </p>
                <p>
                  If the issues span several workflows or you need a roadmap before deciding what to build, we may recommend the paid{" "}
                  <a
                    href="https://theaveryalexander.com/blueprint"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-primary underline underline-offset-4 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
                  >
                    Business Systems Audit & AI Blueprint
                  </a>
                  . You can use that work to decide what to tackle first. If implementation calls for changes across intake, your CRM, scheduling, or internal handoffs, we can propose a broader scope once the requirements are clear.
                </p>
              </div>

              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/assessment"
                  className="group inline-flex items-center justify-center gap-2 text-center rounded-lg bg-primary px-8 py-4 text-sm sm:text-base font-semibold leading-snug text-primary-foreground border-glow-spin hover:shadow-[0_0_40px_hsl(var(--primary)/0.4)] hover:scale-[1.03] transition-[transform] duration-300"
                >
                  Start Your Free Assessment
                  <ArrowRight className="w-5 h-5 flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <a
                  href={IMPLEMENTATION_REVIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 text-center rounded-lg border border-border px-8 py-4 text-sm sm:text-base font-semibold leading-snug text-foreground hover:bg-card transition-colors duration-200"
                >
                  <Compass className="w-5 h-5 flex-shrink-0 text-primary" />
                  Book a Complimentary Implementation Review
                </a>
              </div>

              <p className="mt-6 text-sm text-muted-foreground/70">
                Implementation onboarding is scheduled after you approve the scope and sign the agreement.
              </p>
            </motion.div>
          </div>
        </section>

        {/* FAQ — navy */}
        <section className="py-24 bg-navy">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              className="text-center mb-14"
            >
              <h2 className="section-title text-navy-foreground">
                AI Lead Conversion System FAQ
              </h2>
            </motion.div>

            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="w-full space-y-3">
                {faqs.map((faq, index) => (
                  <AccordionItem
                    key={faq.q}
                    value={`item-${index}`}
                    className="border border-navy-foreground/10 rounded-lg px-5 data-[state=open]:border-l-[3px] data-[state=open]:border-l-primary data-[state=open]:bg-primary/[0.04] transition-all duration-200"
                  >
                    <AccordionTrigger className="text-left font-semibold text-navy-foreground hover:text-primary transition-colors py-5">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-navy-foreground/60 leading-relaxed pb-5">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        <ConnectSection />
        <HeartbeatFooter />
      </main>
      <ScrollToTopButton />
    </div>
  );
};

export default AILeadResponseSystem;
