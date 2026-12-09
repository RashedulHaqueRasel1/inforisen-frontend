import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";

/**
 * Key Features — placeholder shell.
 * TODO: build out from the Figma design (3 feature cards).
 */
const FEATURES = [
  {
    title: "API Integration",
    text: "Free API — connect your own panel, website or store and place automatic orders.",
  },
  {
    title: "Mass Order",
    text: "Place multiple orders in one request. Built for agencies and resellers.",
  },
  {
    title: "Drip Feed System",
    text: "Set quantity per interval for gradual, natural-looking delivery.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20">
      <Container>
        <SectionHeading
          pill="Key Features"
          title="Our SMM Panel Platform Comes With Powerful Features"
        />

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <h3 className="text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{feature.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
