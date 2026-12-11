import Image from "next/image";
import Button, { ArrowUpRight } from "@/components/ui/button";
import Reveal from "@/components/common/Reveal";
import CountUp from "@/components/common/CountUp";

/* Figma "Counter" (1:9610). Icon box size + inset of the vector inside it. */
const STATS = [
  { label: "Total Active Users", value: 13485, locale: "en-US" as const, icon: "active-users", w: 62, inset: "9.37% 4.22% 19.89% 2.87%" },
  { label: "Total Services", value: 4298, locale: "en-US" as const, icon: "services", w: 50, inset: "0" },
  { label: "Total Users", value: 13590, locale: "en-US" as const, icon: "users", w: 50, inset: "9.37% 5.21% 19.89% 5.21%" },
  { label: "Total Orders", value: 1390199, locale: "en-IN" as const, icon: "orders", w: 50, inset: "0 10.72%" },
  { label: "Total Completed Orders", value: 1109869, locale: "en-IN" as const, icon: "completed", w: 50, inset: "4.68% 4.73% 4.68% 4.69%" },
  { label: "Total Ticket", value: 10561, locale: "en-US" as const, icon: "ticket", w: 50, inset: "8.37% 2.08% 8.33% 2.08%" },
];

/* Cards alternate between the gradient and its mirror image (orange corner
 * bottom-right, then bottom-left). */
const CARD_GRADIENT =
  "linear-gradient(126.66deg, #231f20 18.8%, #1c1717 73.04%, #ff7700 125.63%)";
const CARD_GRADIENT_MIRRORED =
  "linear-gradient(233.34deg, #231f20 18.8%, #1c1717 73.04%, #ff7700 125.63%)";

export default function Stats() {
  return (
    <section className="relative flex flex-col items-center justify-end overflow-x-clip pt-16 pb-5 lg:min-h-[672px]">
      <Image
        src="/images/stats/counter-bg.svg"
        alt=""
        width={2239}
        height={782}
        className="pointer-events-none absolute top-[-54.84px] left-[calc(50%-1120px)] h-[781.84px] w-[2239.21px] max-w-none"
      />

      <div className="relative mx-auto flex w-full max-w-[1465px] flex-col items-center gap-[60px] px-4 sm:px-6 lg:px-8">
        <Reveal className="w-full">
          <div className="flex flex-wrap justify-center gap-x-[30.66px] gap-y-[31px]">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className="flex h-[186px] w-full flex-col items-center rounded-xl pt-7 shadow-[0_0_0_1px_rgba(143,84,46,0.4),0_0_0_3px_#231f20,0_0_0_4px_rgba(143,84,46,0.8)] sm:w-[327px]"
                style={{
                  backgroundImage: (i < 4 ? i % 2 : (i - 4) % 2) === 0 ? CARD_GRADIENT : CARD_GRADIENT_MIRRORED,
                }}
              >
                <div className="relative h-[50px] shrink-0" style={{ width: stat.w }}>
                  <div className="absolute" style={{ inset: stat.inset }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/images/stats/${stat.icon}.svg`}
                      alt=""
                      className="block size-full max-w-none"
                    />
                  </div>
                </div>
                <div className="mt-[22px] flex flex-col items-center gap-1 text-center leading-normal whitespace-nowrap">
                  <p className="text-sm font-medium text-[#d2d2d2]">{stat.label}</p>
                  <p className="text-[28px] font-semibold text-accent">
                    <CountUp target={stat.value} locale={stat.locale} duration={2600} />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
        <Button className="w-[280px]">
          Starting Prices
          <ArrowUpRight />
        </Button>
      </div>
    </section>
  );
}
