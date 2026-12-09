import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";

/**
 * Advantages — placeholder shell.
 * TODO: build out from the Figma design (6 advantage cards + country-specific
 * services card). Copy below is the text shown in the design.
 */
const ADVANTAGES = [
  {
    title: "High-Quality Engagements",
    text: "Real-looking engagement, with drop rates below 5%.",
  },
  {
    title: "Wide Range of Services",
    text: "Facebook, Instagram, TikTok, YouTube, Telegram, Spotify and more.",
  },
  {
    title: "User-Friendly Dashboard",
    text: "Track orders in real time, reorder in a few clicks, order in under a minute.",
  },
  {
    title: "Cost-Effective SMM Service",
    text: "Starting at $0.01.",
  },
  {
    title: "24/7 Support",
    text: "Average response under 5 minutes. Support in English, Bangla, Hindi and Urdu via Telegram and Facebook.",
  },
  {
    title: "Refund Opportunity",
    text: "Failed or partial orders refunded, credited within 12 hours. Every service qualifies.",
  },
  {
    title: "Country-Specific Services",
    text: "20+ countries: USA, UK, India, Brazil, Arab and more.",
  },
];

export default function Advantages() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          pill="The Key Power"
          title="Advantages of Using Our Top SMM Panels Services"
          description="Every order you place on our premium SMM panel comes backed by quality delivery, competitive pricing, and support that keeps your campaigns running without interruption."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ADVANTAGES.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <h3 className="text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
