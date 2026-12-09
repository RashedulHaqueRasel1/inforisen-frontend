import Container from "@/components/ui/container";
import Button from "@/components/ui/button";
import Reveal from "@/components/common/Reveal";

/** "#1 Global Growth Platform" — intro section between hero and stats. */
export default function Growth() {
  return (
    <section className="relative overflow-hidden py-[75px]">
      <div
        aria-hidden="true"
        className="bg-dots pointer-events-none absolute top-0 right-0 h-64 w-64 opacity-30 [mask-image:radial-gradient(circle,black,transparent_70%)]"
      />
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div>
              <span className="inline-flex items-center rounded-lg border border-pill-border bg-primary-black px-4 py-1.5 text-xs font-semibold tracking-[0.15em] text-accent uppercase">
                Global Leader in SMM
              </span>
              <h2 className="mt-5 font-mono text-[36px] leading-[1.4] font-semibold text-foreground">
                <span className="text-accent">#1 Global Growth</span> Platform
              </h2>
              <p className="mt-5 font-mono text-[32px] leading-[1.4] font-medium text-[#f7f2f2]">
                Join us today, and let&apos;s take your social media expertise
                to the next level!
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div>
              <p className="text-base leading-[1.6] text-muted">
                We started as a wholesale SMM panel built for resellers. We
                grew into a platform trusted by creators, agencies, and brands
                across 20+ countries, with one dashboard, fast delivery, and
                pricing that actually leaves room for profit.
              </p>
              <Button className="mt-7">
                Get In Touch <span aria-hidden="true">↗</span>
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
