import Container from "@/components/ui/container";
import Button from "@/components/ui/button";
import Reveal from "@/components/common/Reveal";

/** Figures exactly as shown in the Figma design. */
const STATS = [
  { label: "Total Active Users", value: "13,485" },
  { label: "Total Services", value: "4,298" },
  { label: "Total Users", value: "13,590" },
  { label: "Total Orders", value: "13,90,199" },
  { label: "Total Completed Orders", value: "11,09,869" },
  { label: "Total Ticket", value: "10,561" },
];

export default function Stats() {
  return (
    <section className="py-14 lg:py-20">
      <Container>
        <Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 text-center transition-colors duration-300 hover:border-accent/50 sm:p-8"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-70"
                />
                <div
                  aria-hidden="true"
                  className="absolute -top-10 left-1/2 h-20 w-40 -translate-x-1/2 rounded-full bg-accent/15 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                />
                <p className="relative font-mono text-3xl font-bold text-accent sm:text-4xl">
                  {stat.value}
                </p>
                <p className="relative mt-2 text-sm text-muted">{stat.label}</p>
                <span className="sr-only">Stat {i + 1} of 6</span>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="mt-10 flex justify-center">
            <Button size="lg">
              Starting Prices <span aria-hidden="true">↗</span>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
