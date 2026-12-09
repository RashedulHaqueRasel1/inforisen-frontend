import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Button from "@/components/ui/button";
import Reveal from "@/components/common/Reveal";

const AFFILIATE_STATS = [
  { value: "30%", label: "Earn Upto 30% Commission" },
  { value: "5%", label: "Your Referrals Earn You 5% of Their First Order" },
  { value: "24/7", label: "Start Earning With Us" },
];

export default function Affiliate() {
  return (
    <section className="relative overflow-hidden py-[75px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 -right-32 h-80 w-80 rounded-full bg-accent/10 blur-3xl"
      />
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div>
              <SectionHeading
                align="left"
                pill="Affiliate & Child Panel"
                title={
                  <>
                    Earn More From Every Order With{" "}
                    <span className="text-accent">Affiliate &amp; Child Panel</span>
                  </>
                }
                description="Earn commissions by promoting with your unique affiliate link — payouts land straight in your dashboard. You can also build your own branded child panel and sell SMM services under your own name."
              />
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {AFFILIATE_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-border bg-card p-4"
                  >
                    <p className="font-mono text-2xl font-bold text-accent">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Button size="lg">
                  View Affiliate <span aria-hidden="true">↗</span>
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="relative flex min-h-[360px] flex-col items-center justify-center overflow-hidden rounded-[2rem] border border-accent/25 bg-gradient-to-br from-[#2a1503] via-card to-background p-10 text-center lg:min-h-[420px]">
              <div
                aria-hidden="true"
                className="bg-dots absolute inset-0 opacity-20 [mask-image:radial-gradient(circle_at_center,black,transparent_70%)]"
              />
              <div
                aria-hidden="true"
                className="absolute -top-16 h-48 w-48 rounded-full bg-accent/20 blur-3xl"
              />
              <div className="relative">
                <span className="inline-flex items-center rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-accent-light uppercase">
                  Up to 30% commission
                </span>
                <p className="mt-6 bg-gradient-to-r from-accent-light via-accent to-accent-deep bg-clip-text font-mono text-8xl font-extrabold text-transparent sm:text-9xl">
                  30%
                </p>
                <p className="mt-3 text-xl font-semibold text-foreground">
                  Commission Rate
                </p>
                <p className="mt-2 text-sm text-muted">
                  Every order your referrals place earns you — paid out to your
                  dashboard.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
