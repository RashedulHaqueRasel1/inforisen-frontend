import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Button from "@/components/ui/button";

/**
 * Story — placeholder shell.
 * TODO: build out from the Figma design ("The Story Behind Inforisen" copy
 * + Bitcoin visual in concentric circles).
 */
export default function Story() {
  return (
    <section id="story" className="py-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              pill="SMM Panel Services Provider"
              title="The Story Behind Inforisen"
              description="Inforisen started in 2020 after the founder experienced overpriced panels, frequent scams, slow delivery and poor refunds. Today a team of 10 runs the platform 24/7, delivering 2.4M+ orders across 20+ countries including USA, UK, India, Thailand, Philippines and Nigeria. We never ask for your password or bank details. Our Trade License is publicly listed, and every transaction runs through verified payment gateways."
            />
            <div className="mt-8">
              <Button>Sign Up for Free</Button>
            </div>
          </div>
          <div className="flex items-center justify-center rounded-2xl border border-border bg-card p-12">
            <p className="text-7xl font-bold text-accent">₿</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
