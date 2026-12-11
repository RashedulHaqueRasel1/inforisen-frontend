import Image from "next/image";
import Button, { ArrowUpRight } from "@/components/ui/button";
import Pill from "@/components/ui/pill";
import Reveal from "@/components/common/Reveal";

/* Decorative stars (Figma 1:9593). x is the offset from the 1920 frame centre. */
const STARS = [
  { src: "/images/common/star-14.svg", x: 36, y: 25, size: 14 },
  { src: "/images/common/star-21.svg", x: -833, y: 328, size: 21 },
  { src: "/images/common/star-56.svg", x: -465, y: 300, size: 56 },
  { src: "/images/common/star-28.svg", x: -221.06, y: 189, size: 28 },
  { src: "/images/common/star-16.svg", x: -710.91, y: 98.09, size: 15.82 },
  { src: "/images/common/star-28.svg", x: 173, y: 272, size: 28 },
  { src: "/images/common/star-14.svg", x: 467.84, y: 173, size: 14 },
  { src: "/images/common/star-14.svg", x: 820, y: 106, size: 14 },
];

/* Figma "#1 Global Growth Platform™" (1:9580): padding 80 / 260, gap 231. */
export default function Growth() {
  return (
    <section className="relative overflow-x-clip py-16 lg:py-20">
      {STARS.map((star, i) => (
        <Image
          key={i}
          src={star.src}
          alt=""
          width={Math.round(star.size)}
          height={Math.round(star.size)}
          className="pointer-events-none absolute max-w-none opacity-50"
          style={{
            left: `calc(50% + ${star.x}px)`,
            top: star.y,
            width: star.size,
            height: star.size,
          }}
        />
      ))}

      <div className="relative mx-auto flex w-full max-w-[1464px] flex-col items-start gap-10 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-center lg:gap-[231px] lg:px-8">
        <Reveal className="lg:w-[585px] lg:shrink-0">
          <div className="flex flex-col items-start gap-4">
            <Pill>Global Leader in SMM</Pill>
            <div className="flex max-w-[585px] flex-col gap-2 font-mono">
              <h2 className="text-[28px] leading-[1.33] font-semibold tracking-[-0.04em] text-accent sm:text-[36px] sm:leading-[47.96px]">
                #1 Global Growth Platform
              </h2>
              <p className="text-2xl leading-[1.4] font-medium tracking-[-0.04em] text-[#f7f2f2] sm:text-[32px]">
                Join us today, and let&apos;s take <br className="hidden sm:block" />
                your social media expertise <br className="hidden sm:block" />
                to the next level!
              </p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={120} className="lg:w-[584px] lg:shrink-0">
          <div className="flex max-w-[584px] flex-col items-start gap-6">
            <p className="text-base leading-[1.5] font-medium text-[#d2d2d2]">
              We started as a wholesale SMM panel built for resellers. We grew
              into a platform trusted by creators, agencies, and brands across
              20+ countries,{" "}
              <br className="hidden lg:block" />
              with one dashboard, fast delivery, and pricing that
              actually leaves room for profit.
            </p>
            <Button size="lg">
              Get In Touch
              <ArrowUpRight />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
