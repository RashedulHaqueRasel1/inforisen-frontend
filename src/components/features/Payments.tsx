import Container from "@/components/ui/container";
import Button from "@/components/ui/button";
import Reveal from "@/components/common/Reveal";
import { cn } from "@/lib/utils";

const METHODS = [
  "Visa",
  "Mastercard",
  "American Express",
  "UnionPay",
  "bKash",
  "Nagad",
  "Rocket",
  "Upay",
  "OK Wallet",
  "Tap",
  "Islamic Wallet",
  "CellFin",
  "MTB",
  "CityTouch",
  "Dmoney",
  "MCash",
  "DBL Nexus",
  "MeghnaPay",
];

/** Payment logos placed on the orbit rings (desktop visual). */
const ORBIT_LOGOS = [
  { label: "Visa", ring: 0, angle: 205, offset: 0 },
  { label: "Mastercard", ring: 0, angle: 330, offset: 0 },
  { label: "American Express", ring: 1, angle: 160, offset: 0 },
  { label: "Rocket", ring: 1, angle: 25, offset: 0 },
  { label: "bKash", ring: 1, angle: 285, offset: 0 },
  { label: "Nagad", ring: 2, angle: 110, offset: 0 },
  { label: "Upay", ring: 2, angle: 200, offset: 0 },
  { label: "UnionPay", ring: 2, angle: 340, offset: 0 },
];

/**
 * Position a badge on an elliptical ring.
 * ring 0 = innermost, 2 = outermost. Angles in degrees.
 */
function orbitStyle(ring: number, angleDeg: number): React.CSSProperties {
  const rx = [26, 38, 48][ring] ?? 38;
  const ry = [13, 20, 27][ring] ?? 20;
  const rad = (angleDeg * Math.PI) / 180;
  return {
    left: `${50 + rx * Math.cos(rad)}%`,
    top: `${50 + ry * Math.sin(rad)}%`,
    transform: "translate(-50%, -50%)",
  };
}

export default function Payments() {
  return (
    <section id="payments" className="relative overflow-hidden py-[75px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-accent/5 blur-3xl"
      />
      <Container>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <h2 className="max-w-2xl font-mono text-[28px] leading-[1.4] font-medium tracking-[-0.04em] text-foreground">
              For International User and{" "}
              <span className="text-accent">Local Users</span>
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-[1.6] text-muted">
              Visa, Mastercard, American Express, UnionPay, bKash, Nagad,
              Rocket, Upay, OK Wallet, Tap, Islamic Wallet, CellFin, MTB,
              CityTouch, Dmoney, MCash, DBL Nexus, and MeghnaPay — all accepted.
              Every transaction is verified through Pay Station and EPS
              gateways.
            </p>
            <div className="mt-8">
              <Button size="lg">
                Create An Account <span aria-hidden="true">↗</span>
              </Button>
            </div>
          </div>
        </Reveal>

        {/* Orbit visual (desktop) — EPS card: radius 20px, border 2px #FF8A3D, fill #000000, padding 40px */}
        <Reveal delay={120}>
          <div
            className="relative mx-auto mt-14 hidden aspect-[2/1] w-full max-w-4xl rounded-[20px] border-2 border-accent bg-black p-10 md:block"
            aria-hidden="true"
          >
            {/* Concentric ellipses */}
            {[0, 1, 2].map((ring) => (
              <div
                key={ring}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-accent/25"
                style={{
                  width: `${[52, 76, 96][ring]}%`,
                  height: `${[52, 80, 108][ring]}%`,
                }}
              />
            ))}
            {/* Centre glow */}
            <div className="animate-glow absolute top-1/2 left-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-accent-light via-accent to-accent-deep text-center">
              <span className="px-2 text-xs font-bold text-white uppercase">
                Pay
                <br />
                Station
              </span>
            </div>
            {/* Logos on the rings */}
            {ORBIT_LOGOS.map((logo) => (
              <span
                key={logo.label}
                style={orbitStyle(logo.ring, logo.angle)}
                className={cn(
                  "absolute rounded-full border px-3 py-1.5 text-xs font-semibold whitespace-nowrap",
                  logo.label === "bKash" || logo.label === "Nagad"
                    ? "border-accent/50 bg-accent/15 text-accent-light"
                    : "border-border bg-card text-foreground shadow-lg shadow-black/40",
                )}
              >
                {logo.label}
              </span>
            ))}
          </div>
        </Reveal>

        {/* All methods as badges (always visible; the full list on mobile) */}
        <Reveal delay={100}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-2.5">
            {METHODS.map((method) => (
              <span
                key={method}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted transition-colors hover:border-accent/50 hover:text-foreground"
              >
                {method}
              </span>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
