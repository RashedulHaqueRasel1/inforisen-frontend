import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Button from "@/components/ui/button";

/**
 * FAQ — placeholder shell.
 * TODO: build out from the Figma design (accordion with the first item open).
 * First answer is the text shown in the design; other questions are collapsed.
 */
const FAQS = [
  {
    question: "What is an SMM panel?",
    answer:
      "An SMM panel is an online platform where you can buy social media services, such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media presence faster and at a lower cost than traditional marketing.",
    open: true,
  },
  { question: "Is my account safe? Do you need my password?", open: false },
  { question: "How fast does delivery start?", open: false },
  { question: "How can I check the status of my order?", open: false },
  { question: "Do you offer refunds?", open: false },
  { question: "Can I resell your services or use your API?", open: false },
  { question: "Which payment methods do you accept?", open: false },
  { question: "Which SMM panel is the best in 2025?", open: false },
];

export default function Faq() {
  return (
    <section className="py-20">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              pill="Frequently Asked Question"
              title="Most Asked Questions On Our SMM Panel"
              description="See our replies to some of the most asked questions about SMM panels."
            />
            <div className="mt-8">
              <Button>Contact Us</Button>
            </div>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq) => (
              <div
                key={faq.question}
                className={
                  faq.open
                    ? "rounded-2xl border border-accent/40 bg-card p-5"
                    : "rounded-2xl border border-border bg-card p-5"
                }
              >
                <p
                  className={
                    faq.open
                      ? "font-semibold text-accent"
                      : "font-semibold text-foreground"
                  }
                >
                  {faq.question}
                </p>
                {faq.open && faq.answer ? (
                  <p className="mt-2 text-sm text-muted">{faq.answer}</p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
