import type { ReactNode } from "react";
import Button, { ArrowUpRight } from "@/components/ui/button";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/common/Reveal";
import CountUp from "@/components/common/CountUp";
import { cn } from "@/lib/utils";

const DIR = "/images/power";

/* Icon size inside the 80px tile, per Figma. */
const ADVANTAGES: Array<{
  id: string;
  title: ReactNode;
  text: ReactNode;
  icon: string;
  w: number;
  h: number;
}> = [
  {
    id: "quality",
    title: "High-Quality Engagements",
    text: (
      <>
        Every service on our panel delivers real-looking engagement backed by both real accounts and
        bot-based sources, whichever fits your goal. Drop rates stay below{" "}
        <CountUp target={5} suffix="%" /> across most services, meaning the numbers
        you order hold after delivery. Whether you need volume at speed or quality that lasts, both
        options are available on the same panel.
      </>
    ),
    icon: `${DIR}/star.svg`,
    w: 36,
    h: 36,
  },
  {
    id: "wide-range",
    title: "Wide Range of Services",
    text: "From Instagram and TikTok to LinkedIn, Spotify, Discord, Threads, and even website traffic, our SMM panel covers every major platform in one place. No need to juggle multiple providers for different campaigns.",
    icon: `${DIR}/wide-range.svg`,
    w: 36,
    h: 36,
  },
  {
    id: "dashboard",
    title: "User-Friendly Dashboard",
    text: "Everything runs from one dashboard: add funds, place orders, track deliveries, check refunds, raise support tickets, and stay updated on announcements, all from desktop or mobile. No complicated navigation, no switching between pages. First-time users find their way around without any guidance",
    icon: `${DIR}/dashboard.svg`,
    w: 36,
    h: 36,
  },
  {
    id: "cost-effective",
    title: "Cost-Effective SMM Services  (From $0.01)",
    text: (
      <>
        You do not need a big budget to grow on social media. Every service on our panel starts at
        just $0.01, with a minimum order of <CountUp target={100} /> units, so you
        can test any service without overspending. Regular buyers get exclusive discounts, and bulk
        orders run at wholesale rates, meaning the more you order, the more you save.
      </>
    ),
    icon: `${DIR}/cost-effective.png`,
    w: 60,
    h: 60,
  },
  {
    id: "payment-systems",
    title: (
      <>
        <CountUp target={10} suffix="+" /> methods Payment Systems
      </>
    ),
    text: "Pay your way with Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, CellFin, MTB, Dmoney, MCash, and more. Whether you are paying from Bangladesh or anywhere internationally, a familiar option is always available. Every deposit is instant and fee-free, verified through Pay Station and EPS gateways.",
    icon: `${DIR}/payment-phone.png`,
    w: 73,
    h: 80,
  },
  {
    id: "orders-start",
    title: "Orders start in 1 minute",
    text: "Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, so you always know what to expect before ordering. No guessing, no waiting around for updates, just place your order and watch it run live from your dashboard.",
    icon: `${DIR}/power-button.png`,
    w: 60,
    h: 60,
  },
  {
    id: "support",
    title: (
      <>
        Avg response under <CountUp target={5} /> minutes (24/7 Support)
      </>
    ),
    text: (
      <>
        Our support team is available around the clock across Telegram and Facebook. Reach us on
        Telegram, and most responses come back instantly maximum wait time is{" "}
        <CountUp target={5} /> minutes. Whether you are troubleshooting an order at
        midnight or managing a campaign over the weekend, someone is always ready. Support is
        available in English, Bangla, Hindi, and Urdu.
      </>
    ),
    icon: `${DIR}/telephone.png`,
    w: 50,
    h: 50,
  },
  {
    id: "refund",
    title: "Refund Opportunity",
    text: (
      <>
        Every order on our panel is covered. If your order fails, delivers partially, or runs into a
        payment issue, you are eligible for a refund, no exceptions. Submit your request directly
        from the dashboard or contact our support team, and the amount gets credited to your panel
        balance within <CountUp target={12} /> hours. Every service qualifies, no
        fine print.
      </>
    ),
    icon: `${DIR}/refund.png`,
    w: 70,
    h: 70,
  },
  {
    id: "country-specific",
    title: "Country-Specific Services",
    text: (
      <>
        Not all engagement is equal. Our panel offers country-specific services across{" "}
        <CountUp target={20} suffix="+" /> countries, including the USA, UK, India,
        Brazil, the Arab, and more. So, your followers, likes, and views come from the audience that
        actually matters to your campaign.
      </>
    ),
    icon: `${DIR}/globe.png`,
    w: 80,
    h: 90,
  },
];

/* Figma "The key Power" (1:10893): 1920x1607, padding 80 / 260. Its content is
 * ~90px taller than the frame and is centred, so it overflows both edges. Outer columns
 * glow orange at the bottom; the middle column glows at the top. */
export default function Advantages() {
  return (
    <section className="relative overflow-x-clip py-20 lg:flex lg:h-[1607px] lg:items-center lg:py-0">
      {/* eslint-disable @next/next/no-img-element */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 w-[1920px] -translate-x-1/2">
        <img src={`${DIR}/bg-1.svg`} alt="" className="absolute top-[-200.06px] left-[-200px] h-[1870px] w-[2320px] max-w-none" />
        <img src={`${DIR}/bg-2.svg`} alt="" className="absolute top-[326.89px] left-[143.71px] h-[683.18px] w-[1632.85px] max-w-none mix-blend-lighten" />
        <img src={`${DIR}/bg-3.svg`} alt="" className="absolute top-[342.71px] left-[119.56px] h-[651.3px] w-[1706.74px] max-w-none mix-blend-plus-lighter" />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1464px] flex-col items-center gap-[60px] px-4 sm:px-6 lg:px-8">
        <Reveal className="w-full max-w-[885px]">
          <SectionHeading
            sparkles
            pill="The key Power"
            title={
              <>
                Advantages of Using <span className="text-accent">Our Top SMM Panels Services</span>
              </>
            }
            description={
              <p>
                Every order you place on our premium SMM panel comes backed by quality delivery,
                competitive pricing, and <br className="hidden lg:block" />
                support that keeps your campaigns running without interruption.
              </p>
            }
          />
        </Reveal>

        <div className="grid w-full grid-cols-1 gap-x-[31px] gap-y-[30px] md:grid-cols-2 lg:grid-cols-3">
          {ADVANTAGES.map((item, i) => {
            const middle = i % 3 === 1;
            return (
              <Reveal key={item.id} delay={(i % 3) * 80} className="h-full">
                <article
                  className={cn(
                    "flex h-full min-h-[370px] flex-col items-start gap-8 rounded-[20px] border p-8",
                    middle
                      ? "border-primary-black bg-gradient-to-t from-[#010101] from-[79.612%] to-accent to-[191.26%]"
                      : "border-accent bg-gradient-to-b from-[#010101] from-[20.025%] to-accent to-[293.36%]",
                  )}
                >
                  <span className="flex size-20 shrink-0 items-center justify-center rounded-xl border border-accent bg-white/[0.04]">
                    <img
                      src={item.icon}
                      alt=""
                      className="max-w-none object-cover"
                      style={{ width: item.w, height: item.h }}
                    />
                  </span>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-xl leading-[1.5] font-semibold whitespace-pre-wrap text-accent">{item.title}</h3>
                    <p className="text-sm leading-[1.5] font-medium text-[#d2d2d2]">{item.text}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
        {/* eslint-enable @next/next/no-img-element */}

        <Button size="lg">
          Buy Now
          <ArrowUpRight />
        </Button>
      </div>
    </section>
  );
}
