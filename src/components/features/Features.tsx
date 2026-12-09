import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/common/Reveal";

function CodeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m8 6-6 6 6 6M16 6l6 6-6 6" />
    </svg>
  );
}

function LayersIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m12 2 10 5.5-10 5.5L2 7.5 12 2z" />
      <path d="m2 12.5 10 5.5 10-5.5" />
      <path d="m2 17.5 10 5.5 10-5.5" opacity="0.45" />
    </svg>
  );
}

function DropletIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2.7s6.5 7 6.5 11.3a6.5 6.5 0 0 1-13 0C5.5 9.7 12 2.7 12 2.7z" />
      <path d="M9.5 14a2.5 2.5 0 0 0 2.5 2.5" />
    </svg>
  );
}

const FEATURES = [
  {
    icon: <CodeIcon />,
    title: "API Integration",
    text: "Free API — connect your own panel, website or store and place automatic orders.",
  },
  {
    icon: <LayersIcon />,
    title: "Mass Order",
    text: "Place multiple orders in one request. Built for agencies and resellers.",
  },
  {
    icon: <DropletIcon />,
    title: "Drip Feed System",
    text: "Set quantity per interval for gradual, natural-looking delivery.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-16 lg:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            pill="Key Features"
            title={
              <>
                Our SMM Panel Platform Comes With{" "}
                <span className="text-accent">Powerful Features</span>
              </>
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 90} className="h-full">
              <div className="group h-full rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 sm:p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  {feature.icon}
                </span>
                <h3 className="mt-5 font-mono text-xl font-bold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {feature.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
