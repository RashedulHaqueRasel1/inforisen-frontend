import Container from "@/components/ui/container";
import Button from "@/components/ui/button";
import Reveal from "@/components/common/Reveal";

/** Small lock icon used on the Sign In button. */
function LockIcon() {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

/** Platform chips floating around the hero visual. */
const PLATFORM_CHIPS = [
  { label: "Facebook", short: "f", className: "bg-[#1877f2]" },
  { label: "Instagram", short: "ig", className: "bg-gradient-to-tr from-[#feda75] via-[#d62976] to-[#962fbf]" },
  { label: "LinkedIn", short: "in", className: "bg-[#0a66c2]" },
  { label: "Spotify", short: "sp", className: "bg-[#1db954]" },
  { label: "Telegram", short: "tg", className: "bg-[#229ed9]" },
  { label: "TikTok", short: "tk", className: "bg-black ring-1 ring-white/30" },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden py-24">
      {/* Decorative dotted glow, top-left */}
      <div
        aria-hidden="true"
        className="bg-dots pointer-events-none absolute -top-10 -left-10 h-72 w-72 opacity-40 [mask-image:radial-gradient(circle,black,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -right-32 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
      />

      <Container>
        {/* Offer strip */}
        <Reveal>
          <p className="mx-auto w-fit rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-center text-xs font-semibold text-accent-light sm:text-sm">
            Special Offer: Deposit $100 and get a 5% Bonus instantly.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 items-center gap-14 lg:mt-14 lg:grid-cols-2 lg:gap-8">
          {/* Copy — 654px wide per Figma */}
          <Reveal>
            <div className="flex max-w-[654px] flex-col items-center text-center lg:items-start lg:text-left">
              <span className="inline-flex items-center rounded-lg border border-pill-border bg-primary-black px-4 py-1.5 text-xs font-semibold tracking-[0.15em] text-accent uppercase">
                World&apos;s #1 SMM Panel
              </span>
              <h1 className="mt-6 font-display text-[48px] leading-[1.2] font-normal text-white">
                World&apos;s Best and{" "}
                <span className="text-accent">Cheapest SMM Panel</span>{" "}
                Services Provider
              </h1>
              <p className="mt-6 max-w-xl text-base leading-[1.6] text-muted">
                4,562+ services across 12 platforms. 2.4M+ orders delivered
                $0.01/1K. Orders begin in 1 minute.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                <Button size="lg" className="w-[206px]">
                  <LockIcon />
                  Sign In
                </Button>
                <Button variant="outline" size="lg" className="w-[200px] px-4 whitespace-nowrap">
                  Create An Account
                </Button>
              </div>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted lg:justify-start">
                <span>
                  <span className="font-mono font-bold text-foreground">4,562+</span>{" "}
                  Services
                </span>
                <span className="hidden h-4 w-px bg-border sm:block" aria-hidden="true" />
                <span>
                  <span className="font-mono font-bold text-foreground">2.4M+</span>{" "}
                  Orders Delivered
                </span>
                <span className="hidden h-4 w-px bg-border sm:block" aria-hidden="true" />
                <span>
                  <span className="font-mono font-bold text-foreground">$0.01/1K</span>{" "}
                  Starting Price
                </span>
              </div>
            </div>
          </Reveal>

          {/* Visual — 730x754 per Figma */}
          <Reveal delay={150}>
            <div className="relative mx-auto w-full max-w-[730px]">
              {/* Hero glow (radial gradient from Figma) */}
              <div
                aria-hidden="true"
                className="hero-glow pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl"
              />
              {/* Dotted globe */}
              <div
                aria-hidden="true"
                className="bg-dots absolute -top-6 -right-4 h-56 w-56 rounded-full opacity-60 [mask-image:radial-gradient(circle,black,transparent_72%)]"
              />
              {/* Orange planet */}
              <div
                aria-hidden="true"
                className="animate-float-slow absolute -top-4 right-10 h-16 w-16 rounded-full bg-gradient-to-br from-accent-light to-accent-deep shadow-lg shadow-accent/40"
              />
              {/* Main visual panel */}
              <div className="relative overflow-hidden rounded-[2rem] border border-accent/25 bg-gradient-to-br from-[#2a1503] via-card to-background p-6 shadow-2xl shadow-accent/10 sm:p-8">
                <div
                  aria-hidden="true"
                  className="bg-dots absolute inset-0 opacity-25 [mask-image:radial-gradient(circle_at_70%_20%,black,transparent_65%)]"
                />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent-light">
                      Live Growth
                    </span>
                    <span className="font-mono text-xs text-muted">inforisen</span>
                  </div>

                  {/* Upward chart */}
                  <svg
                    viewBox="0 0 320 140"
                    className="mt-6 w-full"
                    role="img"
                    aria-label="Growth chart trending upward"
                  >
                    <defs>
                      <linearGradient id="chartLine" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#ffb558" />
                        <stop offset="100%" stopColor="#fe6511" />
                      </linearGradient>
                      <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ff8a3d" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#ff8a3d" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 120 L45 100 L90 108 L140 70 L190 78 L240 40 L290 28 L320 12 L320 140 L0 140 Z"
                      fill="url(#chartFill)"
                    />
                    <path
                      d="M0 120 L45 100 L90 108 L140 70 L190 78 L240 40 L290 28 L320 12"
                      fill="none"
                      stroke="url(#chartLine)"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="320" cy="12" r="6" fill="#ff8a3d" />
                    <circle cx="320" cy="12" r="11" fill="none" stroke="#ff8a3d" strokeOpacity="0.4" />
                  </svg>

                  <div className="mt-4 flex items-end justify-between gap-3">
                    <div>
                      <p className="font-mono text-3xl font-bold text-foreground">
                        +128%
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        Average follower growth
                      </p>
                    </div>
                    <div className="flex items-end gap-1.5" aria-hidden="true">
                      {[10, 18, 14, 26, 22, 34, 30, 44].map((h, i) => (
                        <span
                          key={i}
                          style={{ height: `${h * 1.4}px` }}
                          className="w-2.5 rounded-t bg-gradient-to-t from-accent-deep to-accent-light"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Platform card */}
              <div className="animate-float relative z-10 -mt-8 ml-4 flex items-center gap-3 rounded-2xl border border-border bg-card/95 px-4 py-3 shadow-xl shadow-black/50 backdrop-blur sm:ml-8">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-accent-light to-accent-deep text-sm font-bold text-white">
                  i
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground">Inforisen</p>
                  <p className="truncate text-xs text-muted">
                    One dashboard for every platform
                  </p>
                </div>
                <div className="ml-auto flex -space-x-1.5">
                  {PLATFORM_CHIPS.map((chip) => (
                    <span
                      key={chip.label}
                      title={chip.label}
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold text-white ring-2 ring-card ${chip.className}`}
                    >
                      {chip.short}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
