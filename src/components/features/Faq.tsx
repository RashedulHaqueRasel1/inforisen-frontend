import SectionHeading from "@/components/ui/section-heading";
import Button, { ArrowUpRight } from "@/components/ui/button";
import Accordion from "@/components/ui/accordion";
import Reveal from "@/components/common/Reveal";

/* Questions from Figma (1:11667). Only the first answer is written there; the
 * others restate facts given elsewhere on the page. */
const FAQS = [
  {
    title: "What is an SMM panel?",
    content:
      "An SMM panel is an online platform where you can buy social media services, such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media presence faster and at a lower cost than traditional marketing.",
  },
  {
    title: "Is my account safe? Do you need my password?",
    content:
      "Yes, your account is safe. We never ask for your password or bank details. All you provide is the public link to the post, video or profile you want to grow — your login stays entirely with you.",
  },
  {
    title: "How fast does delivery start?",
    content:
      "Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, and you can watch each order run live from your dashboard.",
  },
  {
    title: "Do you offer refills?",
    content:
      "Yes, on services that list refill support. You can request a refill from your dashboard or through the API, and our support team is available 24/7 if you need help.",
  },
  {
    title: "Can I get a refund?",
    content:
      "Yes. If an order fails, delivers partially, or runs into a payment issue, you are eligible for a refund. Request it from the dashboard or contact support, and the amount is credited to your panel balance within 12 hours.",
  },
  {
    title: "What is drip feed delivery?",
    content:
      "Drip feed spreads a large order over time instead of delivering it all at once, so growth looks natural and avoids sudden spikes. Larger orders use drip feed by default, with no manual setup needed.",
  },
  {
    title: "What is the minimum order?",
    content:
      "The minimum order is 100 units, and every service starts at just $0.01, so you can test any service without overspending.",
  },
];

/* Figma "FAQ" (1:11641): 1920x889 over a mirrored, 85%-darkened neon photo.
 * Content at top 80: 520px text column, gap 195, 685px accordion. */
export default function Faq() {
  return (
    <section id="faq" className="relative overflow-clip pt-20 pb-20 lg:min-h-[889px] lg:pb-0">
      <div aria-hidden="true" className="absolute inset-y-0 left-1/2 w-[1920px] -translate-x-1/2 -scale-x-100 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/faq/neon.webp"
          alt=""
          className="absolute top-[-39.76%] left-[-8.03%] h-[171.09%] w-[138.61%] max-w-none"
        />
        <div className="absolute inset-0 bg-black/85" />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1464px] flex-col items-start gap-12 px-4 sm:px-6 lg:flex-row lg:gap-[195px] lg:px-8">
        <Reveal className="w-full lg:w-[520px] lg:shrink-0">
          <div className="flex flex-col items-start gap-8">
            <SectionHeading
              align="left"
              sparkles
              pill="Frequently Asked Question"
              title={
                <>
                  <span className="text-accent">Most Asked Questions</span>{" "}
                  <br className="hidden lg:block" />
                  On Our SMM Panel
                </>
              }
              description={
                <p>
                  See our replies to some of the most asked <br className="hidden lg:block" />
                  questions about SMM panels.
                </p>
              }
            />
            <Button size="lg">
              Contact Us
              <ArrowUpRight />
            </Button>
          </div>
        </Reveal>

        <Reveal delay={120} className="w-full lg:w-[685px] lg:shrink-0">
          <Accordion items={FAQS} defaultOpen={0} />
        </Reveal>
      </div>
    </section>
  );
}
