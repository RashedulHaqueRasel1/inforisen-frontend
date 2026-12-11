import Button, { LockIcon } from "@/components/ui/button";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/common/Reveal";
import CountUp from "@/components/common/CountUp";

/* Figma "SMM Panel Services Provider" (1:10817): 1920x705, padding 62 / 260, gap 241. */
export default function Story() {
  return (
    <section id="story" className="relative overflow-clip bg-black py-[62px] lg:min-h-[705px]">
      {/* eslint-disable @next/next/no-img-element */}
      <img
        src="/images/story/bg.svg"
        alt=""
        className="pointer-events-none absolute top-[-572.03px] left-[calc(50%-1016.95px)] h-[1340.4px] w-[2033.6px] max-w-none"
      />
      <div className="relative mx-auto flex w-full max-w-[1464px] flex-col items-center gap-12 px-4 sm:px-6 lg:flex-row lg:gap-[241px] lg:px-8">
        <Reveal className="w-full lg:w-[520px] lg:shrink-0">
          <div className="flex flex-col items-start gap-8">
            <SectionHeading
              align="left"
              sparkles
              pill="SMM Panel Services Provider"
              title={
                <>
                  The Story Behind <span className="text-accent">Inforisen</span>
                </>
              }
              descriptionClassName="flex max-w-[520px] flex-col gap-2"
              description={
                <>
                  <p>
                    Inforisen started in 2020 after our founder experienced overpriced panels,
                    frequent scams, slow delivery, and poor refunds firsthand. So we built what the
                    market was missing.
                  </p>
                  <p>
                    Today, a team of <CountUp target={10} /> runs the platform 24/7, delivering{" "}
                    <CountUp target={2.4} decimals={1} suffix="M+" /> orders across{" "}
                    <CountUp target={20} suffix="+" /> countries, including the USA, UK, India, Thailand, Philippines, and Nigeria. We
                    never ask for your password or bank details. Our Trade License is publicly
                    listed, and every transaction runs through verified payment gateways.
                  </p>
                  <p>
                    We exist because resellers, creators, and businesses deserve a panel they can
                    actually trust.
                  </p>
                </>
              }
            />
            <Button size="lg">
              <LockIcon />
              Sign Up for Free
            </Button>
          </div>
        </Reveal>
        <Reveal delay={120} className="w-full max-w-[639px] lg:shrink-0">
          <div className="relative aspect-[639/580] w-full overflow-clip">
            <img
              src="/images/story/bitcoin.svg"
              alt="Bitcoin coin inside glowing orbit rings"
              className="absolute top-0 left-[calc(50%+9.5px)] h-full w-[93.9%] max-w-none -translate-x-1/2"
            />
          </div>
        </Reveal>
        {/* eslint-enable @next/next/no-img-element */}
      </div>
    </section>
  );
}
