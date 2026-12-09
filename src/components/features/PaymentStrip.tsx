import Container from "@/components/ui/container";
import Reveal from "@/components/common/Reveal";

const PAY_STATION = [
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
];

const EPS = [
  "Islamic Wallet",
  "CellFin",
  "MTB",
  "CityTouch",
  "Dmoney",
  "MCash",
  "DBL Nexus",
  "MeghnaPay",
];

function LogoRow({ title, logos }: { title: string; logos: string[] }) {
  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
      <span className="w-44 shrink-0 text-center text-sm font-semibold text-foreground sm:text-right">
        {title}
      </span>
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {logos.map((logo) => (
          <span
            key={logo}
            className="rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-semibold text-muted transition-colors hover:border-accent/50 hover:text-foreground"
          >
            {logo}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Payments strip shown directly above the footer. */
export default function PaymentStrip() {
  return (
    <section className="border-t border-border/60 py-12 lg:py-16">
      <Container>
        <Reveal>
          <div className="space-y-6">
            <LogoRow title="Verified by Pay Station" logos={PAY_STATION} />
            <LogoRow title="Pay With EPS" logos={EPS} />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
