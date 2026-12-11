import type { ReactNode } from "react";
import Image from "next/image";
import Button, { ArrowUpRight, LockIcon } from "@/components/ui/button";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/common/Reveal";
import CountUp from "@/components/common/CountUp";
import { cn } from "@/lib/utils";

/* Figma "How to Use Our SMM Panel" (1:9800). Step 5 reuses the "IV" badge
 * exactly as it appears in the Figma file. */
const STEPS: Array<{
  badge: string;
  badgeTop: string;
  title: string;
  text: ReactNode[];
  textWidth: string;
  cta: string;
  primary?: boolean;
}> = [
  {
    badge: "badge-1",
    badgeTop: "top-[35px]",
    title: "Sign Up",
    text: ["Sign up with your email in under 2 minutes. No verification delays, no setup fees."],
    textWidth: "max-w-[481px]",
    cta: "Sign Up Now",
    primary: true,
  },
  {
    badge: "badge-2",
    badgeTop: "top-10",
    title: "Add Funds",
    text: [
      <>
        Deposit from as little as <CountUp target={1} prefix="$" /> using{" "}
        <CountUp target={10} suffix="+" /> payment methods. Balance updates
      </>,
      "instantly.",
    ],
    textWidth: "max-w-[550px]",
    cta: "Check Payment Methods",
  },
  {
    badge: "badge-3",
    badgeTop: "top-10",
    title: "Browse Our Services",
    text: [
      <>
        <CountUp target={4562} suffix="+" /> services across{" "}
        <CountUp target={12} /> platforms — find the right service for your
      </>,
      "campaign.",
    ],
    textWidth: "max-w-[550px]",
    cta: "Check Our Service",
  },
  {
    badge: "badge-4",
    badgeTop: "top-10",
    title: "Place Your Order",
    text: [
      "Pick your platform, paste your link, and set your quantity. Done in under",
      <>
        <CountUp target={60} /> seconds.
      </>,
    ],
    textWidth: "max-w-[550px]",
    cta: "Sign Up Now",
  },
  {
    badge: "badge-4",
    badgeTop: "top-10",
    title: "Get Result",
    text: ["Small orders start within 1 minute. Track live delivery status directly from your dashboard."],
    textWidth: "max-w-[550px]",
    cta: "Sign Up Now",
  },
];

export default function Steps() {
  return (
    <section className="relative mx-auto mt-[150px] flex overflow-x-clip w-full max-w-[1464px] flex-col items-center gap-[60px] px-4 sm:px-6 lg:px-8">
      {/* World map backdrop: 1400x1232, 212px from the top */}
      <Image
        src="/images/steps/world-map.svg"
        alt=""
        width={1400}
        height={1232}
        className="pointer-events-none absolute top-[212px] left-1/2 h-auto w-[1400px] max-w-none -translate-x-1/2"
      />

      <Reveal className="relative w-full max-w-[675px]">
        <SectionHeading
          sparkles
          pill="How does SMM Panel Work?"
          title={
            <>
              Want To Start Placing Orders On Our Panel? <br className="hidden sm:block" />
              <span className="text-accent">Follow These Easy Steps.</span>
            </>
          }
        />
      </Reveal>

      <div className="relative grid w-full grid-cols-1 gap-x-[60px] gap-y-10 lg:grid-cols-2 lg:gap-y-[60px]">
        {STEPS.map((step, i) => (
          <Reveal key={step.title} delay={(i % 2) * 100}>
            <div className="relative pl-4">
              <div className="relative isolate flex min-h-[234px] flex-col items-start gap-6 overflow-clip rounded-[20px] border border-[#fdf5a6] bg-primary-black px-6 py-8 sm:px-10">
                <Image
                  src="/images/steps/abstract-design.svg"
                  alt=""
                  width={942}
                  height={706}
                  className="pointer-events-none absolute top-[-1px] left-[calc(50%+156px)] -z-10 h-[706px] w-[942px] max-w-none -translate-x-1/2"
                />
                <div className={cn("flex w-full flex-col gap-3", step.textWidth)}>
                  <h3 className="text-2xl leading-[1.5] font-semibold text-[#f7f2f2]">{step.title}</h3>
                  <p className="text-sm leading-[1.5] font-medium text-[#d2d2d2]">
                    {/* Hard line breaks as set in the Figma text (desktop only) */}
                    {step.text.map((line, j) => (
                      <span key={j}>
                        {j > 0 ? (
                          <>
                            {" "}
                            <br className="hidden lg:block" />
                          </>
                        ) : null}
                        {line}
                      </span>
                    ))}
                  </p>
                </div>
                {step.primary ? (
                  <Button size="lg">
                    <LockIcon />
                    {step.cta}
                  </Button>
                ) : (
                  <Button variant="secondary" size="lg">
                    {step.cta}
                  </Button>
                )}
              </div>
              <span
                className={cn(
                  "absolute left-0 flex size-8 items-center justify-center rounded-[4px] bg-gradient-to-b from-accent to-[rgba(254,101,17,0.7)] p-1 backdrop-blur-[2px]",
                  step.badgeTop,
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/images/steps/${step.badge}.svg`}
                  alt=""
                  className={i === 0 ? "size-[24.39px]" : "size-6"}
                />
              </span>
            </div>
          </Reveal>
        ))}
      </div>

      <Button size="lg" className="relative">
        Get Started
        <ArrowUpRight />
      </Button>
    </section>
  );
}
