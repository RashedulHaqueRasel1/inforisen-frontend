import Container from "@/components/ui/container";
import Button from "@/components/ui/button";

/**
 * Payment Methods — placeholder shell.
 * TODO: build out from the Figma design (international + local methods copy,
 * "Create An Account" button, payment-logo orbit visual).
 */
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

export default function Payments() {
  return (
    <section id="payments" className="py-20">
      <Container>
        <div className="flex flex-col items-center text-center">
          <h2 className="max-w-2xl text-3xl font-bold text-foreground sm:text-4xl">
            For International User and <span className="text-accent">Local Users</span>
          </h2>
          <p className="mt-4 max-w-3xl text-muted">
            {METHODS.join(", ")} — all accepted. Every transaction is verified
            through Pay Station and EPS gateways.
          </p>
          <div className="mt-8">
            <Button>Create An Account</Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {METHODS.map((method) => (
              <span
                key={method}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
