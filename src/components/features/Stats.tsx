import Container from "@/components/ui/container";
import Button from "@/components/ui/button";

/**
 * Stats — placeholder shell.
 * TODO: build out from the Figma design (6 stat cards with orange glow +
 * "Starting Prices" button). Values below are the figures shown in the design.
 */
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
    <section className="py-16">
      <Container>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-card p-6 text-center"
            >
              <p className="text-3xl font-bold text-accent">{stat.value}</p>
              <p className="mt-2 text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <Button>Starting Prices</Button>
        </div>
      </Container>
    </section>
  );
}
