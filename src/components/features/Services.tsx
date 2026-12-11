"use client";

import { useState } from "react";
import Image from "next/image";
import Button, { ArrowUpRight } from "@/components/ui/button";
import SectionHeading from "@/components/ui/section-heading";
import Divider from "@/components/ui/divider";
import Reveal from "@/components/common/Reveal";
import { cn } from "@/lib/utils";

interface Platform {
  id: string;
  name: string;
  heading: string;
  copy: string;
}

const ROW_ONE: Platform[] = [
  {
    id: "facebook",
    name: "Facebook",
    heading: "Best SMM Panel for Facebook",
    copy: "Use our Facebook SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on Facebook. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts.",
  },
  {
    id: "instagram",
    name: "Instagram",
    heading: "Best SMM Panel for Instagram",
    copy: "Grow your Instagram with real-looking followers, likes, views and story engagement. Our Instagram services are tuned for steady, natural-looking delivery so your reach climbs without putting your account at risk.",
  },
  {
    id: "youtube",
    name: "YouTube",
    heading: "Best SMM Panel for YouTube",
    copy: "Boost views, subscribers and watch time with YouTube services built for creators. From channel growth to video ranking support, our panel helps your content get discovered by the audience that matters.",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    heading: "Best SMM Panel for LinkedIn",
    copy: "Build authority on LinkedIn with followers, post engagement and company-page growth. Ideal for founders, agencies and B2B brands that want their expertise to reach decision-makers.",
  },
  {
    id: "x",
    name: "X (Twitter)",
    heading: "Best SMM Panel for X (Twitter)",
    copy: "Grow fast on X with followers, likes, reposts and impressions. Our X services help your posts break out of your circle and reach trending conversations in your niche.",
  },
  {
    id: "tiktok",
    name: "TikTok",
    heading: "Best SMM Panel for TikTok",
    copy: "Go viral on TikTok with followers, likes, views and shares that push your videos onto the For You feed. Fast-start delivery keeps your momentum going while your content is still fresh.",
  },
];

const ROW_TWO: Platform[] = [
  {
    id: "telegram",
    name: "Telegram",
    heading: "Best SMM Panel for Telegram",
    copy: "Grow your Telegram channel and group with real-looking members, post views and reactions. Perfect for communities, signal groups and brands building a direct line to their audience.",
  },
  {
    id: "spotify",
    name: "Spotify",
    heading: "Best SMM Panel for Spotify",
    copy: "Get your music heard with Spotify plays, followers and playlist support. Our Spotify services help independent artists and labels reach new listeners every day.",
  },
  {
    id: "soundcloud",
    name: "Sound Cloud",
    heading: "Best SMM Panel for SoundCloud",
    copy: "Push your tracks further on SoundCloud with plays, likes, reposts and followers. Built for producers and artists who want their sound discovered.",
  },
  {
    id: "threads",
    name: "Threads",
    heading: "Best SMM Panel for Threads",
    copy: "Build your presence on Threads with followers and post engagement that gets your ideas into the conversation early, while the platform is still growing fast.",
  },
  {
    id: "discord",
    name: "Discord",
    heading: "Best SMM Panel for Discord",
    copy: "Grow your Discord server with members and activity that make your community feel alive from day one. Ideal for gaming, crypto and creator communities.",
  },
  {
    id: "traffic",
    name: "Traffic",
    heading: "Best SMM Panel for Website Traffic",
    copy: "Drive targeted visitors to your website with traffic services that support your SEO and campaign goals. Choose your volume and watch the sessions roll in.",
  },
  {
    id: "shopee",
    name: "Shopee",
    heading: "Best SMM Panel for Shopee",
    copy: "Boost your Shopee store with followers, likes and product engagement that build trust with shoppers and lift your listings in search.",
  },
];

const PLATFORMS = [...ROW_ONE, ...ROW_TWO];
const ICON_DIR = "/images/services/icons";

/** 24px platform icon, cropped exactly like the Figma image fills. */
function PlatformIcon({ id }: { id: string }) {
  if (id === "traffic") {
    return (
      <span className="relative size-6 shrink-0">
        <Crop src={`${ICON_DIR}/flickr.png`} className="top-[-14.05%] left-[-12.5%] size-[125%]" />
        <span className="absolute top-[7px] left-[6px] size-3 rounded-md bg-[#d4d5d4]" />
        <span className="absolute top-[6px] left-[6px] size-3 overflow-hidden">
          <Crop src={`${ICON_DIR}/globe.png`} className="top-[-15.94%] left-[-32.62%] h-[125%] w-[165.34%]" />
        </span>
      </span>
    );
  }
  if (id === "shopee") {
    return (
      <span className="relative size-6 shrink-0">
        <Crop src={`${ICON_DIR}/reddit.png`} className="top-[-10%] left-[-10%] size-[120%]" />
        <span className="absolute top-2 left-[7px] size-2.5 overflow-hidden">
          <Crop src={`${ICON_DIR}/shopee.png`} className="top-[-22.36%] left-[-21.53%] size-[147.19%]" />
        </span>
      </span>
    );
  }
  return (
    <span className="relative size-6 shrink-0 overflow-hidden">
      <Crop
        src={`${ICON_DIR}/${id}.png`}
        className={id === "facebook" ? "top-[-16.67%] left-[-16.67%] size-[133.33%]" : "top-[-12.5%] left-[-12.5%] size-[125%]"}
      />
    </span>
  );
}

function Crop({ src, className }: { src: string; className: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" className={cn("absolute max-w-none", className)} />;
}

function PlatformTab({
  platform,
  active,
  width,
  onSelect,
}: {
  platform: Platform;
  active: boolean;
  width: string;
  onSelect: () => void;
}) {
  return (
    <Button
      variant={active ? "primary" : "outline"}
      role="tab"
      aria-selected={active}
      aria-controls="service-panel"
      onClick={onSelect}
      className={width}
    >
      <PlatformIcon id={platform.id} />
      {platform.name}
    </Button>
  );
}

/* Facebook illustration (Figma 1:9772): 580x488, positions in px. On small
 * screens the whole composition is zoomed down as one piece. */
function Showcase({ platform }: { platform: Platform }) {
  const isFacebook = platform.id === "facebook";
  return (
    <div className="relative h-[488px] w-[580px] shrink-0 overflow-clip max-sm:[zoom:0.55]">
      <Image
        src="/images/services/subtract.svg"
        alt=""
        width={440}
        height={306}
        loading="eager"
        className="absolute top-[161px] left-[100.82px] h-[306px] w-[440px] max-w-none"
      />
      {/* Character, lower part clipped to the orange card */}
      <div className="absolute top-0 left-[125px] h-[488px] w-[325px] -scale-x-100 [clip-path:inset(161px_0_21px_0)]">
        <Image src="/images/services/character-laptop.png" alt="" fill loading="eager" sizes="325px" className="object-cover" />
      </div>
      <Rocket clip />
      <div className="absolute top-[52.19px] left-[2.01px] flex size-[246.615px] items-center justify-center">
        <Image
          src="/images/services/heart.png"
          alt=""
          width={400}
          height={400}
          loading="eager"
          sizes="181px"
          className="size-[181px] max-w-none shrink-0 -rotate-[29.46deg] object-cover"
        />
      </div>
      <Image
        src="/images/services/target.png"
        alt=""
        width={600}
        height={600}
        loading="eager"
        sizes="297px"
        className="absolute top-[262px] left-[-37px] size-[297px] max-w-none -scale-x-100 object-cover"
      />
      {isFacebook ? (
        <Image
          src="/images/services/facebook-3d.png"
          alt="Facebook"
          width={400}
          height={407}
          loading="eager"
          sizes="199px"
          className="absolute top-[71px] left-[373.82px] h-[202px] w-[199px] max-w-none object-cover"
        />
      ) : (
        <span className="absolute top-[86px] left-[388px] size-[170px] overflow-hidden rounded-[40px] drop-shadow-[0_20px_30px_rgba(0,0,0,0.45)]">
          <Crop src={`${ICON_DIR}/${platform.id === "traffic" ? "flickr" : platform.id === "shopee" ? "reddit" : platform.id}.png`} className="top-[-12.5%] left-[-12.5%] size-[125%]" />
        </span>
      )}
      {/* Character, upper part */}
      <div className="absolute top-0 left-[125px] h-[467px] w-[325px] -scale-x-100 overflow-hidden">
        <Image
          src="/images/services/character-laptop.png"
          alt="Marketer holding a laptop"
          width={832}
          height={1248}
          loading="eager"
          sizes="325px"
          className="absolute top-0 left-[-0.05%] h-[104.5%] w-[100.1%] max-w-none"
        />
      </div>
      <Rocket />
    </div>
  );
}

function Rocket({ clip = false }: { clip?: boolean }) {
  return (
    <div className="absolute top-[285px] left-[419px] flex size-[203.652px] items-center justify-center">
      <div
        className={cn(
          "relative size-[200px] shrink-0 rotate-[1.06deg]",
          clip && "[clip-path:inset(0_78px_18px_0_round_0_0_12px_0)]",
        )}
      >
        {[0, 1].map((i) => (
          <span key={i} className="absolute inset-0 overflow-hidden">
            <Image
              src="/images/services/rocket.png"
              alt=""
              width={440}
              height={440}
              loading="eager"
              sizes="220px"
              className="absolute top-[-4.11%] left-[-4.86%] size-[109.59%] max-w-none"
            />
          </span>
        ))}
      </div>
    </div>
  );
}

/* Figma "SMM Panel Services" (1:9696): 1920x1205. */
export default function Services() {
  const [activeId, setActiveId] = useState("facebook");
  const active = PLATFORMS.find((p) => p.id === activeId) ?? PLATFORMS[0];

  return (
    <section id="services" className="relative mt-[150px] overflow-x-clip">
      {/* Texture background: 20% luminosity, clipped to 1920x1263 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[1263px] w-[1920px] -translate-x-1/2 bg-[url(/images/services/bg-texture.png)] bg-[length:1920px_1263px] opacity-20 mix-blend-luminosity"
      />

      <div className="relative mx-auto flex w-full max-w-[1464px] flex-col items-start gap-20 px-4 sm:px-6 lg:px-8">
        <Divider />

        <div className="flex w-full flex-col items-center gap-[60px]">
          <Reveal className="w-full max-w-[885px]">
            <SectionHeading
              sparkles
              pill="SMM Panel Services"
              title={
                <>
                  Our Affordable <span className="text-accent">SMM Panel Services</span> for Your
                  Brand Success
                </>
              }
              description={
                <p>
                  Our social media marketing panel services cover every major platform at prices
                  starting at $0.01. Resellers, <br className="hidden lg:block" />
                  creators, and businesses use our panel to grow their follower base, increase
                  engagement, and drive <br className="hidden lg:block" />
                  conversions without overspending on social media marketing.
                </p>
              }
            />
          </Reveal>

          <div className="flex w-full flex-col gap-12">
            <Reveal delay={100}>
              <div className="flex flex-col gap-4" role="tablist" aria-label="Platforms">
                <div className="flex flex-wrap justify-center gap-3 xl:flex-nowrap xl:justify-between xl:gap-0">
                  {ROW_ONE.map((p) => (
                    <PlatformTab
                      key={p.id}
                      platform={p}
                      active={p.id === activeId}
                      width="w-[220px]"
                      onSelect={() => setActiveId(p.id)}
                    />
                  ))}
                </div>
                <div className="flex flex-wrap justify-center gap-3 xl:flex-nowrap xl:justify-between xl:gap-0">
                  {ROW_TWO.map((p) => (
                    <PlatformTab
                      key={p.id}
                      platform={p}
                      active={p.id === activeId}
                      width="w-[186px]"
                      onSelect={() => setActiveId(p.id)}
                    />
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div
                id="service-panel"
                role="tabpanel"
                className="relative isolate flex flex-col items-center gap-8 overflow-hidden rounded-[20px] border border-[#fdf5a6] px-6 pt-1 pb-10 lg:h-[499px] lg:flex-row lg:items-start lg:gap-10 lg:px-10 lg:pb-0"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 bg-[url(/images/common/button-noise.png)] bg-[length:307.2px_307.2px] opacity-40 mix-blend-plus-lighter"
                />
                <Showcase platform={active} />
                <div className="flex max-w-[600px] flex-col items-start gap-8 lg:mt-[126px]">
                  <div className="flex flex-col gap-3">
                    <h3 className="text-2xl leading-[1.5] font-semibold text-accent">{active.heading}</h3>
                    <p className="text-base leading-[1.5] font-medium text-[#d2d2d2]">{active.copy}</p>
                  </div>
                  <Button size="lg">
                    Our {active.name === "X (Twitter)" ? "X" : active.name} Service
                    <ArrowUpRight />
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>

          <Button size="lg">
            View More Services &amp; Prices
            <ArrowUpRight />
          </Button>
        </div>

        <Divider />
      </div>
    </section>
  );
}
