import SectionHeading from "@/components/ui/section-heading";
import Button, { ArrowUpRight } from "@/components/ui/button";
import Accordion from "@/components/ui/accordion";
import Reveal from "@/components/common/Reveal";

/* Only the first answer is written in Figma; the rest are collapsed there. */
const GROUPS = [
  {
    title: "Digital Marketing Agencies",
    content:
      "Running campaigns for multiple clients means bulk orders across different platforms every day. One unreliable SMM panel provider delays everything, and your clients notice. Our panel provides agencies with full API integration, mass ordering, and wholesale pricing, so every client order is processed from a single dashboard without manual entry: more volume, less friction, better margins.",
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

/* Figma "Social Media Marketing" / Who can benefit (1:11131): 1920x932,
 * content centred vertically, 520px text column + 685px accordion. */
export default function Benefits() {
  return (
    <section className="relative flex items-center overflow-x-clip py-16 lg:min-h-[932px] lg:py-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/benefits/waves.svg"
        alt=""
        className="pointer-events-none absolute top-[0.38px] left-[calc(50%-1496.06px)] h-[1408.5px] w-[2991.55px] max-w-none opacity-[0.12]"
      />
      <div className="relative mx-auto flex w-full max-w-[1464px] flex-col items-start gap-12 px-4 sm:px-6 lg:flex-row lg:justify-between lg:px-8">
        <Reveal className="w-full lg:w-[520px] lg:shrink-0">
          <div className="flex flex-col items-start gap-8">
            <SectionHeading
              align="left"
              sparkles
              pill="Who can benefit"
              title={
                <>
                  <span className="text-accent">Who Can Benefit</span> From{" "}
                  <br className="hidden lg:block" />
                  Our SMM Services?
                </>
              }
              description={
                <p>
                  From solo creators to large agencies, our panel serves{" "}
                  <br className="hidden lg:block" />
                  anyone who needs faster, more reliable social media{" "}
                  <br className="hidden lg:block" />
                  growth at a price that makes sense for their budget.
                </p>
              }
            />
            <Button size="lg">
              Don&rsquo;t Wait
              <ArrowUpRight />
            </Button>
          </div>
        </Reveal>

        <Reveal delay={120} className="w-full lg:w-[685px] lg:shrink-0">
          <Accordion items={GROUPS} defaultOpen={0} />
        </Reveal>
      </div>
    </section>
  );
}
