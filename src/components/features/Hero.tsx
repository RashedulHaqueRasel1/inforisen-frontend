import Container from "@/components/ui/container";
import Button from "@/components/ui/button";

/**
 * Hero — placeholder shell.
 * TODO: build out from the Figma design (badge pill, headline, stats strip,
 * offer bar, CTA buttons, hero visual with dotted globe + chart).
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <Container>
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center rounded-full border border-accent/40 bg-card px-4 py-1.5 text-xs font-semibold tracking-widest text-accent uppercase">
            World&apos;s #1 SMM Panel
          </span>
          <h1 className="mt-6 max-w-4xl text-4xl font-bold text-foreground sm:text-5xl lg:text-6xl">
            World&apos;s Best and{" "}
            <span className="text-accent">Cheapest SMM Panel</span> Services
            Provider
          </h1>
          <p className="mt-6 max-w-2xl text-base text-muted sm:text-lg">
            4,562+ services across 12 platforms. 2.4M+ orders delivered
            $0.01/1K. Orders begin in 1 minute.
          </p>
          <p className="mt-4 text-sm font-medium text-accent">
            Special Offer: Deposit $100 and get a 5% Bonus instantly.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button size="lg">Sign In</Button>
            <Button variant="outline" size="lg">
              Create An Account
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
