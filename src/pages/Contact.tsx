import React from "react";
import { Link } from "react-router-dom";
import HeartbeatNavbar from "@/components/HeartbeatNavbar";
import HeartbeatFooter from "@/components/HeartbeatFooter";
import SEOHead from "@/components/SEOHead";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SubpageHero from "@/components/SubpageHero";
import AnimatedSection from "@/components/AnimatedSection";
import ContactForm from "@/components/ContactForm";
import { Separator } from "@/components/ui/separator";

const Contact = () => {
  const trustPoints = [
    "AI automation solutions for small businesses",
    "CRM and workflow automation",
    "Digital marketing systems",
    "Custom business infrastructure",
  ];

  return (
    <>
      <SEOHead
        title="Contact Us - Heartbeat of South Bay"
        description="Contact Heartbeat of South Bay about lead response, missed calls, and follow-up for your service business."
        ogTitle="Contact Us - Heartbeat of South Bay"
        ogDescription="Contact Heartbeat of South Bay about lead response, missed calls, and follow-up for your service business."
        canonicalUrl={`${window.location.origin}/contact`}
      />
      <HeartbeatNavbar />

      <main className="bg-background balanced-copy">
        <SubpageHero
          title="Get in Touch"
          subtitle="Tell us what’s getting in the way of responding to inquiries, following up, or handing work off to the right person."
        />

        {/* PRIMARY: Contact Form + Trust */}
        <section className="py-16 bg-navy relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -mr-64 -mt-64 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] -ml-48 -mb-48 pointer-events-none" />
          <div className="mx-auto max-w-[1100px] px-4">
            <div className="mb-16">
              <ContactForm
                areaOfInterest="Contact Page Inquiry"
                formIdPrefix="contact"
              />
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-navy-foreground text-center mb-10">
              Why Work With Heartbeat of South&nbsp;Bay
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mx-auto">
              {trustPoints.map((point) => (
                <div key={point} className="flex items-start gap-3 bg-white/10 backdrop-blur p-5 rounded-xl">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-navy-foreground/70 text-sm font-medium">{point}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="mx-auto max-w-[1100px] px-4 py-8">
          <Separator className="bg-border" />
        </div>

        {/* SECONDARY: Assessment */}
        <AnimatedSection>
          <section className="pb-16">
            <div className="mx-auto max-w-[1100px] px-4 text-center">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
                Find the Gaps in Your Lead-Handling Process
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Get initial findings on lead response, follow-up, tracking, and handoff. The assessment is complimentary, and a review of your findings is optional.
              </p>
              <Link
                to="/assessment"
                className="group inline-flex items-center justify-center gap-2 text-center rounded-lg bg-primary px-8 py-4 text-sm sm:text-base font-semibold leading-snug text-primary-foreground border-glow-spin hover:shadow-[0_0_40px_hsl(var(--primary)/0.4)] hover:scale-[1.03] transition-[transform] duration-300"
              >
                Start Your Assessment
                <ArrowRight className="w-5 h-5 flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </section>
        </AnimatedSection>
      </main>

      <HeartbeatFooter />
    </>
  );
};

export default Contact;
