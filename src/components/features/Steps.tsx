import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Button from "@/components/ui/button";
import Reveal from "@/components/common/Reveal";

const STEPS = [
  {
    numeral: "I",
    title: "Sign Up",
    text: "Sign up with your email in under 2 minutes. No verification delays, no setup fees.",
    cta: "Sign Up Now",
  },
  {
    numeral: "II",
    title: "Add Funds",
    text: "Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.",
    cta: "Check Payment Methods",
  },
  {
    numeral: "III",
    title: "Browse Our Services",
    text: "4,562+ services across 12 platforms — find the right service for your goal.",
    cta: "Check Our Service",
  },
  {
    numeral: "IV",
    title: "Place Your Order",
    text: "Pick platform, paste link, set quantity. Done in under 60 seconds.",
    cta: "Sign Up Now",
  },
  {
    numeral: "V",
    title: "Get Result",
    text: "Small orders start within 1 minute. Track live delivery status directly from dashboard.",
    cta: "Sign Up Now",
  },
];

export default function Steps() {
  return (
    <section className="relative overflow-hidden py-16 lg:py-24">
      {/* Faint world-map dots backdrop */}
      <div
        aria-hidden="true"
        className="bg-dots pointer-events-none absolute inset-0 opacity-[0.13] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <Container className="relative">
        <Reveal>
          <SectionHeading
            pill="How does SMM Panel Work?"
            title={
              <>
                Want To Start Placing Orders On Our Panel?{" "}
                <span className="text-accent">Follow These Easy Steps.</span>
              </>
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((step, i) => (
            <Reveal key={step.numeral} delay={i * 90} className="h-full">
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50">
                <div
                  aria-hidden="true"
                  className="bg-dots absolute inset-0 opacity-20"
                />
                <div className="relative">
                  <p className="font-mono text-5xl font-bold text-accent/90 transition-colors group-hover:text-accent">
                    {step.numeral}
                  </p>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {step.text}
                  </p>
                  <p className="mt-5 text-sm font-semibold text-accent">
                    {step.cta} <span aria-hidden="true">→</span>
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-10 flex justify-center">
            <Button size="lg">
              Get Started <span aria-hidden="true">↗</span>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
