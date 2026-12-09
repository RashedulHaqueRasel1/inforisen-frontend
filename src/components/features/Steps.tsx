import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Button from "@/components/ui/button";

/**
 * How to Use — placeholder shell.
 * TODO: build out from the Figma design (5 step cards with Roman numerals
 * I–V over a faint world map, each with its own CTA link).
 */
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
    <section className="py-20">
      <Container>
        <SectionHeading
          pill="How does SMM Panel Work?"
          title={
            <>
              Want To Start Placing Orders On Our Panel?{" "}
              <span className="text-accent">Follow These Easy Steps.</span>
            </>
          }
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((step) => (
            <div
              key={step.numeral}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <p className="text-4xl font-bold text-accent">{step.numeral}</p>
              <h3 className="mt-4 text-lg font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{step.text}</p>
              <p className="mt-4 text-sm font-semibold text-accent">
                {step.cta}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button>Get Started</Button>
        </div>
      </Container>
    </section>
  );
}
