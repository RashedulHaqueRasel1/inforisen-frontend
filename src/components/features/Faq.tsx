import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Button from "@/components/ui/button";
import Accordion from "@/components/ui/accordion";
import Reveal from "@/components/common/Reveal";

const FAQS = [
  {
    question: "What is an SMM panel?",
    answer:
      "An SMM panel is an online platform where you can buy social media services, such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media presence faster and at a lower cost than traditional marketing.",
  },
  {
    question: "Is my account safe? Do you need my password?",
    answer:
      "Yes, your account is safe. We never ask for your password or bank details. All you provide is the public link to the post, video or profile you want to grow — your login stays entirely with you.",
  },
  {
    question: "How fast does delivery start?",
    answer:
      "Small orders start within 1 minute of placing them. Larger orders begin shortly after and progress steadily; you can track live delivery status directly from your dashboard.",
  },
  {
    question: "How can I check the status of my order?",
    answer:
      "Every order appears in your dashboard with a live status — pending, in progress, partial or completed. You can also reorder in a few clicks from the same screen.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "Yes. Failed or partial orders are refunded, credited to your balance within 12 hours. Every service qualifies — just open a support ticket and our team will handle it.",
  },
  {
    question: "Can I resell your services or use your API?",
    answer:
      "Absolutely. Our free API lets you connect your own panel, website or store and place automatic orders, and mass ordering supports agencies and resellers. You can also build your own branded child panel.",
  },
  {
    question: "Which payment methods do you accept?",
    answer:
      "Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, Upay, OK Wallet, Tap, Islamic Wallet, CellFin, MTB, CityTouch, Dmoney, MCash, DBL Nexus and MeghnaPay. Every transaction is verified through Pay Station and EPS gateways.",
  },
  {
    question: "Which SMM panel is the best in 2025?",
    answer:
      "The best panel combines honest pricing, fast delivery, real-looking engagement and support that answers. Inforisen is built on exactly that: services from $0.01, delivery from 1 minute, and 24/7 support across 20+ countries.",
  },
];

export default function Faq() {
  return (
    <section className="py-[75px]">
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div>
              <SectionHeading
                align="left"
                pill="Frequently Asked Question"
                title={
                  <>
                    Most Asked Questions On{" "}
                    <span className="text-accent">Our SMM Panel</span>
                  </>
                }
                description="See our replies to some of the most asked questions about SMM panels."
              />
              <div className="mt-8">
                <Button size="lg">
                  Contact Us <span aria-hidden="true">↗</span>
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <Accordion
              items={FAQS.map((faq) => ({
                title: faq.question,
                content: faq.answer,
              }))}
              defaultOpen={0}
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
