import SectionHeading from "@/components/ui/section-heading";
import CardCarousel, { type CarouselCard } from "@/components/common/CardCarousel";
import Reveal from "@/components/common/Reveal";
import { cn } from "@/lib/utils";

const FEATURES: CarouselCard[] = [
  {
    title: "API Integration",
    text: "Our SMM panel API runs on REST with JSON response, free for all accounts, no separate signup needed. Resellers and developers can place orders, check live order status, pull the full service list, manage refills, cancel orders, and check account balance, all programmatically. Connect once and automate everything from a single integration.",
    icon: "/images/features/api-integration.png",
    iconWidth: 80,
    iconHeight: 80,
  },
  {
    title: "Mass Order",
    text: "Stop placing orders one by one. With mass ordering, you submit everything in a single go, multiple links, multiple platforms, and no volume limit. Every mass order runs at wholesale pricing, so the bigger your campaign. The more you order, the more you save.",
    icon: "/images/features/mass-order.png",
    iconWidth: 70,
    iconHeight: 70,
  },
  {
    title: "Drip Feed System",
    text: "Our panel automatically detects order size and delivers gradually, with no manual setup needed. Larger orders trigger drip feed by default, spreading delivery over time so growth looks natural and avoids sudden spikes that could flag your account. Available across most services on the panel.",
    icon: "/images/features/drip-feed.png",
    iconWidth: 80,
    iconHeight: 71,
  },
];

/* Figma "Advantages of Using" / Key Features (1:10748): 1920x914, padding 79 / 260.
 * The Figma page repeats this section unchanged as 1:11376, so it takes an id
 * and whether it opens with the 150px section gap. */
export default function Features({ id = "features", spaced = true }: { id?: string; spaced?: boolean }) {
  return (
    <section id={id} className={cn("relative overflow-x-clip py-[79px] lg:min-h-[914px]", spaced && "mt-[150px]")}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/features/bg-glow.svg"
        alt=""
        className="pointer-events-none absolute top-[-200px] left-[calc(50%-1460px)] h-[1314px] w-[2920px] max-w-none"
      />
      <div className="relative mx-auto flex w-full max-w-[1464px] flex-col items-center gap-[60px] px-4 sm:px-6 lg:px-8">
        <Reveal className="w-full max-w-[885px]">
          <SectionHeading
            sparkles
            pill="Key Features"
            title={
              <>
                Key Features of <span className="text-accent">Our SMM Panel</span>
              </>
            }
            description={
              <p>
                From API integration to drip-feed control, every feature in our SMM panel is built
                to give <br className="hidden md:block" />
                resellers, creators, and agencies full control over how their orders run.
              </p>
            }
          />
        </Reveal>
        <Reveal delay={100} className="w-full">
          <CardCarousel cards={FEATURES} label="feature" />
        </Reveal>
      </div>
    </section>
  );
}
