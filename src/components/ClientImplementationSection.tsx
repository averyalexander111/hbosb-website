import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const ClientImplementationSection = () => (
  <section className="bg-navy py-14 sm:py-20" aria-labelledby="client-implementation-heading">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl grid gap-8 lg:grid-cols-2 lg:gap-14 lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Client implementation</p>
          <h2 id="client-implementation-heading" className="mt-4 text-3xl sm:text-4xl font-bold leading-tight text-navy-foreground">
            A website inquiry became something the team could act on.
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-navy-foreground/80">
            A professional services practice needed a reliable way to capture and review inquiries from its website. Heartbeat of South Bay connected the contact form to a shared inquiry log and set up email alerts so new submissions could be reviewed and followed up on.
          </p>
        </div>
        <div>
          <ol aria-label="Client inquiry workflow" className="grid gap-3 sm:grid-cols-3">
            {["Website form", "Inquiry logged", "Team notified"].map((label, index) => (
              <li key={label} className="flex items-center gap-3 sm:flex-col sm:items-start rounded-2xl border border-navy-foreground/15 bg-navy-light p-5">
                <span aria-hidden="true" className="text-sm font-semibold text-primary">0{index + 1}</span>
                <span className="text-base font-semibold text-navy-foreground">{label}</span>
              </li>
            ))}
          </ol>
          <p className="mt-7 text-base leading-relaxed text-navy-foreground/80">Want to see where inquiries may be getting stuck in your business?</p>
          <Link to="/assessment" className="group mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-navy">
            Start Your Assessment
            <ArrowRight aria-hidden="true" className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export default ClientImplementationSection;