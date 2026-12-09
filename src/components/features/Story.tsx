import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Button from "@/components/ui/button";
import Reveal from "@/components/common/Reveal";

export default function Story() {
  return (
    <section id="story" className="relative overflow-hidden py-[75px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full bg-accent/5 blur-3xl"
      />
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div>
              <SectionHeading
                align="left"
                pill="SMM Panel Services Provider"
                title="The Story Behind Inforisen"
                description="Inforisen started in 2020 after the founder experienced overpriced panels, frequent scams, slow delivery and poor refunds. Today a team of 10 runs the platform 24/7, delivering 2.4M+ orders across 20+ countries including USA, UK, India, Thailand, Philippines and Nigeria."
              />
              <p className="mt-5 max-w-xl leading-relaxed text-muted">
                We never ask for your password or bank details. Our Trade
                License is publicly listed, and every transaction runs through
                verified payment gateways.
              </p>
              <div className="mt-8">
                <Button size="lg">
                  Sign Up for Free
                </Button>
              </div>
            </div>
          </Reveal>

          {/* Bitcoin visual: concentric circles + squiggle arrows on a grid */}
          <Reveal delay={150}>
            <div className="bg-grid relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-[2rem] border border-border bg-card lg:min-h-[460px]">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,122,0,0.12),transparent_60%)]"
              />
              {/* Concentric rings */}
              <div
                aria-hidden="true"
                className="absolute h-64 w-64 rounded-full border border-accent/25 sm:h-80 sm:w-80"
              />
              <div
                aria-hidden="true"
                className="animate-spin-slow absolute h-80 w-80 rounded-full border border-dashed border-accent/20 sm:h-[26rem] sm:w-[26rem]"
              />
              <div
                aria-hidden="true"
                className="absolute h-48 w-48 rounded-full border border-accent/35 sm:h-56 sm:w-56"
              />
              {/* Squiggle arrows */}
              <svg
                aria-hidden="true"
                viewBox="0 0 200 60"
                className="absolute top-10 left-6 w-28 text-accent/70 sm:w-36"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <path d="M4 52 C 40 8, 90 56, 130 16 S 180 10, 196 26" />
                <path d="M184 14 L198 28 L180 34" />
              </svg>
              <svg
                aria-hidden="true"
                viewBox="0 0 200 60"
                className="absolute right-6 bottom-10 w-28 -scale-x-100 text-accent/70 sm:w-36"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <path d="M4 52 C 40 8, 90 56, 130 16 S 180 10, 196 26" />
                <path d="M184 14 L198 28 L180 34" />
              </svg>
              {/* Bitcoin */}
              <div className="animate-glow relative flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-accent-light via-accent to-accent-deep shadow-2xl shadow-accent/40 sm:h-40 sm:w-40">
                <span className="text-6xl font-extrabold text-white sm:text-7xl">
                  ₿
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
