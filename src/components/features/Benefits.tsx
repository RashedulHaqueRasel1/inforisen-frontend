import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Button from "@/components/ui/button";
import Accordion from "@/components/ui/accordion";
import Reveal from "@/components/common/Reveal";

const GROUPS = [
  {
    title: "Digital Marketing Agencies",
    content:
      "API access, mass ordering, wholesale pricing and a single dashboard for client work — run every client's growth from one place and keep your margins healthy.",
  },
  {
    title: "E-commerce & Local Businesses",
    content:
      "Turn social proof into sales. More followers and engagement on your store's profiles build trust with shoppers before they ever visit your website.",
  },
  {
    title: "Influencers & Content Creators",
    content:
      "Grow your audience steadily so brand deals and collaborations come to you. Our panel supports the platforms where your content lives.",
  },
  {
    title: "Musicians & Artists",
    content:
      "Get your tracks and videos in front of new listeners with plays, followers and engagement across Spotify, YouTube, TikTok and SoundCloud.",
  },
  {
    title: "Startups & New Brands",
    content:
      "Launch with social proof from day one. Affordable growth means a new brand can look established while it is still finding its first customers.",
  },
  {
    title: "Non-Profits & Event Organisers",
    content:
      "Spread your message further on a tight budget. Reach more supporters, fill more seats and grow your community without overspending.",
  },
];

export default function Benefits() {
  return (
    <section className="py-[75px]">
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div>
              <SectionHeading
                align="left"
                pill="Who can benefit"
                title="Who Can Benefit From Our SMM Services?"
                description="From solo creators to large agencies, our panel serves anyone who needs faster, more reliable social media growth at a price that makes sense for their budget."
              />
              <div className="mt-8">
                <Button size="lg">
                  Don&apos;t Wait <span aria-hidden="true">↗</span>
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <Accordion items={GROUPS} defaultOpen={0} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
