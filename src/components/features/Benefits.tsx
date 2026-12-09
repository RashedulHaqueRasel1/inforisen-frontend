import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Button from "@/components/ui/button";

/**
 * Who Can Benefit — placeholder shell.
 * TODO: build out from the Figma design (accordion with the first item open:
 * Digital Marketing Agencies, then E-commerce & Local Businesses, Influencers
 * & Content Creators, Musicians & Artists, Startups & New Brands,
 * Non-Profits & Event Organisers).
 */
const GROUPS = [
  "Digital Marketing Agencies",
  "E-commerce & Local Businesses",
  "Influencers & Content Creators",
  "Musicians & Artists",
  "Startups & New Brands",
  "Non-Profits & Event Organisers",
];

export default function Benefits() {
  return (
    <section className="py-20">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              pill="Who can benefit"
              title="Who Can Benefit From Our SMM Services?"
              description="From solo creators to large agencies, our panel serves anyone who needs faster, more reliable social media growth at a price that makes sense for their budget."
            />
            <div className="mt-8">
              <Button>Don&apos;t Wait</Button>
            </div>
          </div>

          <div className="space-y-3">
            {GROUPS.map((group, index) => (
              <div
                key={group}
                className={
                  index === 0
                    ? "rounded-2xl border border-accent/40 bg-card p-5"
                    : "rounded-2xl border border-border bg-card p-5"
                }
              >
                <p
                  className={
                    index === 0
                      ? "font-semibold text-accent"
                      : "font-semibold text-foreground"
                  }
                >
                  {group}
                </p>
                {index === 0 ? (
                  <p className="mt-2 text-sm text-muted">
                    API access, mass ordering, wholesale pricing and a single
                    dashboard for client work.
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
