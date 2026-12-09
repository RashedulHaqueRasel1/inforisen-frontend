import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Button from "@/components/ui/button";

/**
 * Affiliate & Child Panel — placeholder shell.
 * TODO: build out from the Figma design ("30%" commission visual, affiliate
 * link copy, "View Affiliate" button).
 */
export default function Affiliate() {
  return (
    <section className="py-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              pill="Affiliate & Child Panel"
              title="Earn More From Every Order With Affiliate & Child Panel"
              description="Earn commissions by promoting with your unique affiliate link — payouts land in your dashboard. You can also build your own branded child panel."
            />
            <div className="mt-6 flex flex-wrap gap-6 text-sm text-muted">
              <span>Earn up to 30% commission</span>
              <span>Your referrals earn you 5% of their first order</span>
            </div>
            <div className="mt-8">
              <Button>View Affiliate</Button>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-12 text-center">
            <p className="text-7xl font-bold text-accent">30%</p>
            <p className="mt-2 text-lg font-semibold text-foreground">
              Commission Rate
            </p>
            <p className="mt-1 text-sm text-muted">Up to 30% commission</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
