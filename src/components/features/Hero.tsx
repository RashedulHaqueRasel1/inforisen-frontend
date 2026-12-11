import type { CSSProperties } from "react";
import Image from "next/image";
import Button, { LockIcon } from "@/components/ui/button";
import Pill from "@/components/ui/pill";
import CountUp from "@/components/common/CountUp";


const u = (px: number) => `${(px / 7.3).toFixed(3)}cqw`;
const box = (left: number, top: number, width: number, height: number): CSSProperties => ({
  left: u(left),
  top: u(top),
  width: u(width),
  height: u(height),
});


const SOCIAL_ICONS = [
  { src: "/images/hero/facebook.png", alt: "Facebook", left: 184.03, width: 79.94, ratio: 234 / 234 },
  { src: "/images/hero/instagram.png", alt: "Instagram", left: 263.97, width: 79.06, ratio: 230 / 234 },
  { src: "/images/hero/linkedin.png", alt: "LinkedIn", left: 343.03, width: 79.99, ratio: 234 / 234 },
  { src: "/images/hero/spotify.png", alt: "Spotify", left: 423.03, width: 80.96, ratio: 234 / 231 },
  { src: "/images/hero/telegram.png", alt: "Telegram", left: 503.99, width: 78.99, ratio: 230 / 234 },
  { src: "/images/hero/tiktok.png", alt: "TikTok", left: 582.98, width: 78.99, ratio: 230 / 234 },
];

function HeroImage() {
  return (
    <div className="@container relative aspect-[730/754] w-full max-w-[460px] -translate-x-[3%] shrink-0 overflow-clip sm:max-w-[540px] lg:max-w-[730px] lg:translate-x-0">
      {/* Orange globe with glow */}
      <Image
        src="/images/hero/globe-glow.svg"
        alt=""
        width={669}
        height={669}
        priority
        className="absolute max-w-none"
        style={box(167 - 79, 200 - 79, 668.914, 668.914)}
      />
      <Image
        src="/images/hero/globe-texture.png"
        alt=""
        width={1024}
        height={936}
        priority
        sizes="(min-width: 1024px) 517px, 71vw"
        className="absolute max-w-none object-cover object-bottom"
        style={box(164, 197, 517, 517)}
      />
      {/* Lower half of the character, clipped to the globe circle */}
      <div
        className="absolute"
        style={{
          ...box(182, 0, 510, 765),
          clipPath: "ellipse(50.686% 33.791% at 47.157% 59.542%)",
        }}
      >
        <Image
          src="/images/hero/character.png"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 510px, 70vw"
          className="object-cover"
        />
      </div>
      {/* Whiteboard card, rotated -13.88deg */}
      <div className="animate-float-slow absolute flex items-center justify-center" style={box(0, 399, 323.431, 248.372)}>
        <div
          className="relative shrink-0 -rotate-[13.88deg] overflow-hidden"
          style={{ width: u(287.499), height: u(184.821) }}
        >
          <Image
            src="/images/hero/whiteboard.png"
            alt=""
            width={800}
            height={475}
            priority
            sizes="(min-width: 1024px) 385px, 53vw"
            className="absolute top-[-13.91%] left-[-13.84%] h-[123.65%] w-[133.93%] max-w-none"
          />
        </div>
      </div>
      {/* Upper part of the character */}
      <div className="absolute overflow-hidden" style={box(182, 0, 510, 601)}>
        <Image
          src="/images/hero/character.png"
          alt="Smiling marketer giving two thumbs up"
          width={832}
          height={1248}
          priority
          sizes="(min-width: 1024px) 510px, 70vw"
          className="absolute top-0 left-0 h-[127.29%] w-full max-w-none"
        />
      </div>
      <Image
        src="/images/hero/bar-graph.png"
        alt=""
        width={1006}
        height={1006}
        priority
        sizes="(min-width: 1024px) 503px, 69vw"
        className="absolute max-w-none object-cover"
        style={box(292, 211, 503, 503)}
      />

      {/* Social icon tray */}
      <div
        className="absolute border border-white/[0.14] bg-white/[0.05] shadow-[0_8px_24px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md"
        style={{ ...box(152, 626, 542, 128), borderRadius: u(20) }}
      />
      {SOCIAL_ICONS.map((icon) => (
        <Image
          key={icon.alt}
          src={icon.src}
          alt={icon.alt}
          width={240}
          height={Math.round(240 / icon.ratio)}
          loading="eager"
          sizes="(min-width: 1024px) 80px, 11vw"
          className="absolute max-w-none -translate-y-1/2 object-cover"
          style={{
            left: u(icon.left),
            top: u(690),
            width: u(icon.width),
            aspectRatio: String(icon.ratio),
            height: "auto",
          }}
        />
      ))}

      {/* "Inforisen" label with soft orange glow */}
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2 bg-accent opacity-10 blur-[25px]"
        style={{ left: u(422.5), top: u(614), width: u(301), height: u(72) }}
      />
      <div
        className="absolute flex items-center justify-center border border-white/[0.14] bg-white/[0.05] shadow-[0_8px_24px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md"
        style={{
          left: u(274),
          top: u(578),
          width: u(319),
          padding: `${u(20)} ${u(28)}`,
          borderRadius: u(20),
        }}
      >
        <p
          className="font-inter leading-none font-bold whitespace-nowrap text-[#f7f2f2]"
          style={{
            fontSize: u(28),
            letterSpacing: u(0.56),
            textShadow: "0 2px 12px rgba(255,255,255,0.15)",
          }}
        >
          Inforisen
        </p>
      </div>
    </div>
  );
}


const HERO_BG_STRIPS = Array.from({ length: 9 }, (_, i) => 258 + i * 165);

export default function Hero() {
  return (
    <section id="home" className="relative overflow-x-clip pt-8 pb-12 sm:pt-10 sm:pb-16 lg:min-h-[960px] lg:pt-6 lg:pb-[96px]">

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-20 bottom-0 overflow-hidden"
      >
        <Image
          src="/images/hero/hero-backdrop.svg"
          alt=""
          width={1920}
          height={960}
          priority
          className="absolute top-0 left-1/2 h-[960px] min-h-full w-[1920px] max-w-none -translate-x-1/2 object-cover object-top opacity-80 [mask-image:linear-gradient(to_bottom,black_60%,transparent_98%)] lg:opacity-100 lg:[mask-image:none]"
        />


        <div className="absolute top-[207px] left-1/2 size-[1280px] -translate-x-1/2 rounded-full opacity-50 [mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.45)_0%,black_18%,rgba(0,0,0,0.5)_45%,transparent_64%)]">

          <Image
            src="/images/hero/hero-world.svg"
            alt=""
            width={1280}
            height={1280}
            priority
            unoptimized
            className="animate-globe-spin size-full max-w-none"
          />
        </div>


        <div className="absolute top-0 left-1/2 h-full w-[1920px] max-w-none -translate-x-1/2 opacity-55 [mask-image:linear-gradient(to_bottom,transparent_0%,black_18%,black_45%,transparent_88%)] lg:h-[960px]">
          {HERO_BG_STRIPS.map((left) => (
            <div
              key={left}
              className="absolute inset-y-0 w-[84px] border-l border-white/[0.025] bg-gradient-to-b from-white/[0.02] via-[#666666]/[0.015] to-transparent backdrop-blur-[4px]"
              style={{ left }}
            />
          ))}
        </div>
      </div>

      <div className="relative mx-auto flex w-full max-w-[1464px] flex-col items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:flex-row lg:gap-4 lg:px-8">
        <div className="animate-hero-enter w-full lg:w-[654px] lg:shrink-0">
          <div className="flex flex-col items-center gap-7 text-center sm:gap-9 lg:items-start lg:gap-12 lg:text-left">
            <div className="flex flex-col items-center gap-4 lg:items-start">
              <div className="flex flex-col items-center gap-2 lg:items-start">
                <Pill>World&apos;s #1 SMM PANEL</Pill>
                <h1 className="font-display text-[30px] leading-[1.2] font-normal text-[#f7f2f2] sm:text-[42px] lg:text-[48px]">
                  World&apos;s Best and <br className="hidden sm:block" />
                  <span className="text-accent">Cheapest SMM Panel </span>
                  Services Provider
                </h1>
              </div>
              <div className="flex max-w-[577px] flex-col gap-2 text-sm leading-[1.6] font-medium text-[#d2d2d2] sm:text-base">
                <p>
                  <CountUp target={4562} suffix="+" duration={2200} immediate /> services across{" "}
                  <CountUp target={12} duration={1800} immediate /> platforms.{" "}
                  <CountUp target={2.4} decimals={1} suffix="M+" duration={2200} immediate /> orders delivered.
                  Starting at $0.01/1K. Orders begin in 1 minute.
                </p>
                <p>
                  Special Offer: Deposit <CountUp target={100} prefix="$" duration={2000} immediate /> and get a{" "}
                  <CountUp target={5} suffix="%" duration={1600} immediate /> Bonus instantly.
                </p>
              </div>
            </div>
            <div className="flex w-full max-w-[360px] flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
              <Button className="h-12 w-full sm:h-14 sm:w-[206px]">
                <LockIcon />
                Sign In
              </Button>
              <Button variant="outline" className="h-12 w-full sm:h-14 sm:w-[200px]">
                Create An Account
              </Button>
            </div>
          </div>
        </div>

        <div className="animate-hero-enter-delayed flex w-full justify-center lg:w-[730px] lg:shrink-0">
          <HeroImage />
        </div>
      </div>
    </section>
  );
}
