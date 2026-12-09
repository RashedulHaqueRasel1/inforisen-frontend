"use client";

import { useState } from "react";
import Container from "@/components/ui/container";
import Button from "@/components/ui/button";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/common/Reveal";
import { cn } from "@/lib/utils";

interface Platform {
  id: string;
  name: string;
  /** Short mark shown on the showcase panel. */
  mark: string;
  /** Gradient used for the platform's showcase panel. */
  panelGradient: string;
  heading: string;
  copy: string;
}

const PLATFORMS: Platform[] = [
  {
    id: "facebook",
    name: "Facebook",
    mark: "f",
    panelGradient: "from-[#1877f2] via-[#0d5fd6] to-[#0a3d91]",
    heading: "Best SMM Panel for Facebook",
    copy: "Use our Facebook SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on Facebook. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts.",
  },
  {
    id: "instagram",
    name: "Instagram",
    mark: "ig",
    panelGradient: "from-[#feda75] via-[#d62976] to-[#962fbf]",
    heading: "Best SMM Panel for Instagram",
    copy: "Grow your Instagram with real-looking followers, likes, views and story engagement. Our Instagram services are tuned for steady, natural-looking delivery so your reach climbs without putting your account at risk.",
  },
  {
    id: "youtube",
    name: "YouTube",
    mark: "yt",
    panelGradient: "from-[#ff0000] via-[#c81e1e] to-[#7f1d1d]",
    heading: "Best SMM Panel for YouTube",
    copy: "Boost views, subscribers and watch time with YouTube services built for creators. From channel growth to video ranking support, our panel helps your content get discovered by the audience that matters.",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    mark: "in",
    panelGradient: "from-[#0a66c2] via-[#084e96] to-[#063a6e]",
    heading: "Best SMM Panel for LinkedIn",
    copy: "Build authority on LinkedIn with followers, post engagement and company-page growth. Ideal for founders, agencies and B2B brands that want their expertise to reach decision-makers.",
  },
  {
    id: "x",
    name: "X (Twitter)",
    mark: "x",
    panelGradient: "from-[#1f2937] via-[#111827] to-black",
    heading: "Best SMM Panel for X (Twitter)",
    copy: "Grow fast on X with followers, likes, reposts and impressions. Our X services help your posts break out of your circle and reach trending conversations in your niche.",
  },
  {
    id: "tiktok",
    name: "TikTok",
    mark: "tk",
    panelGradient: "from-[#25f4ee] via-[#111827] to-[#fe2c55]",
    heading: "Best SMM Panel for TikTok",
    copy: "Go viral on TikTok with followers, likes, views and shares that push your videos onto the For You feed. Fast-start delivery keeps your momentum going while your content is still fresh.",
  },
  {
    id: "telegram",
    name: "Telegram",
    mark: "tg",
    panelGradient: "from-[#229ed9] via-[#1c7fb0] to-[#0f4c6e]",
    heading: "Best SMM Panel for Telegram",
    copy: "Grow your Telegram channel and group with real-looking members, post views and reactions. Perfect for communities, signal groups and brands building a direct line to their audience.",
  },
  {
    id: "spotify",
    name: "Spotify",
    mark: "sp",
    panelGradient: "from-[#1db954] via-[#15803d] to-[#052e16]",
    heading: "Best SMM Panel for Spotify",
    copy: "Get your music heard with Spotify plays, followers and playlist support. Our Spotify services help independent artists and labels reach new listeners every day.",
  },
  {
    id: "soundcloud",
    name: "Sound Cloud",
    mark: "sc",
    panelGradient: "from-[#ff5500] via-[#cc4400] to-[#7c2d12]",
    heading: "Best SMM Panel for SoundCloud",
    copy: "Push your tracks further on SoundCloud with plays, likes, reposts and followers. Built for producers and artists who want their sound discovered.",
  },
  {
    id: "threads",
    name: "Threads",
    mark: "th",
    panelGradient: "from-[#374151] via-[#111827] to-black",
    heading: "Best SMM Panel for Threads",
    copy: "Build your presence on Threads with followers and post engagement that gets your ideas into the conversation early, while the platform is still growing fast.",
  },
  {
    id: "discord",
    name: "Discord",
    mark: "dc",
    panelGradient: "from-[#5865f2] via-[#4752c4] to-[#2e3480]",
    heading: "Best SMM Panel for Discord",
    copy: "Grow your Discord server with members and activity that make your community feel alive from day one. Ideal for gaming, crypto and creator communities.",
  },
  {
    id: "traffic",
    name: "Traffic",
    mark: "tr",
    panelGradient: "from-accent-light via-accent to-accent-deep",
    heading: "Best SMM Panel for Website Traffic",
    copy: "Drive targeted visitors to your website with traffic services that support your SEO and campaign goals. Choose your volume and watch the sessions roll in.",
  },
  {
    id: "shopee",
    name: "Shopee",
    mark: "sh",
    panelGradient: "from-[#ee4d2d] via-[#c93a1e] to-[#7c1d0e]",
    heading: "Best SMM Panel for Shopee",
    copy: "Boost your Shopee store with followers, likes and product engagement that build trust with shoppers and lift your listings in search.",
  },
];

/** Decorative heart / target / rocket marks on the showcase panel. */
function ShowcaseMotifs() {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <svg
        viewBox="0 0 24 24"
        className="absolute top-6 right-8 h-10 w-10 text-white/80"
        fill="currentColor"
      >
        <path d="M12 21s-7.5-4.9-9.7-9.2C.7 8.6 2.4 5 5.8 5c2 0 3.4 1.1 4.2 2.4h4c.8-1.3 2.2-2.4 4.2-2.4 3.4 0 5.1 3.6 3.5 6.8C19.5 16.1 12 21 12 21z" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        className="absolute bottom-8 left-6 h-12 w-12 text-white/70"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.4" fill="currentColor" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        className="absolute right-6 bottom-6 h-12 w-12 -rotate-45 text-white/80"
        fill="currentColor"
      >
        <path d="M12 2c3 2 4.5 5.5 4.5 9l2.5 3-4 .5c-.8 2.3-2 4-3 5-1-1-2.2-2.7-3-5l-4-.5 2.5-3C7.5 7.5 9 4 12 2zm0 7a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" />
      </svg>
    </div>
  );
}

export default function Services() {
  const [activeId, setActiveId] = useState("facebook");
  const active = PLATFORMS.find((p) => p.id === activeId) ?? PLATFORMS[0];

  return (
    <section id="services" className="relative overflow-hidden py-[75px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-40 h-96 w-96 rounded-full bg-accent/5 blur-3xl"
      />
      <Container>
        <Reveal>
          <SectionHeading
            pill="SMM Panel Services"
            title={
              <>
                Our Affordable{" "}
                <span className="text-accent">SMM Panel Services</span> for
                Your Brand Success
              </>
            }
            description="Our social media marketing panel services cover every major platform at prices starting at $0.01. Resellers, creators, and businesses use our panel to grow their follower base, increase engagement, and drive conversions without overspending on social media marketing."
          />
        </Reveal>

        {/* Platform tabs */}
        <Reveal delay={100}>
          <div
            className="mt-10 flex flex-wrap justify-center gap-2.5"
            role="tablist"
            aria-label="Platforms"
          >
            {PLATFORMS.map((platform) => (
              <button
                key={platform.id}
                type="button"
                role="tab"
                aria-selected={activeId === platform.id}
                onClick={() => setActiveId(platform.id)}
                className={cn(
                  "flex h-14 cursor-pointer items-center rounded-full border px-5 text-sm font-semibold transition-all duration-200",
                  activeId === platform.id
                    ? "border-transparent bg-gradient-to-r from-accent to-accent-deep text-white shadow-lg shadow-accent/30"
                    : "border-border bg-card text-muted hover:border-accent/50 hover:text-foreground",
                )}
              >
                {platform.name}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Divider: 1400x1 gradient #000 -> #FF7700 -> #000 */}
        <div aria-hidden="true" className="divider-gradient mt-10 w-full" />

        {/* Showcase */}
        <Reveal delay={150} className="mt-10">
          <div className="border-gradient-gold-card overflow-hidden rounded-[2rem]">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Visual panel */}
              <div
                className={cn(
                  "relative flex min-h-[320px] items-center justify-center overflow-hidden bg-gradient-to-br p-8 transition-all duration-500 lg:min-h-[420px]",
                  active.panelGradient,
                )}
              >
                <ShowcaseMotifs />
                <div
                  aria-hidden="true"
                  className="bg-dots absolute inset-0 opacity-20 [mask-image:radial-gradient(circle_at_30%_30%,black,transparent_70%)]"
                />
                <div className="relative text-center">
                  <span className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-white/15 text-4xl font-extrabold text-white ring-1 ring-white/30 backdrop-blur sm:h-28 sm:w-28">
                    {active.mark}
                  </span>
                  <p className="mt-5 font-mono text-sm tracking-widest text-white/85 uppercase">
                    {active.name} Growth
                  </p>
                  <p className="mt-1 text-2xl font-bold text-white">
                    From $0.01
                  </p>
                </div>
              </div>

              {/* Copy */}
              <div className="flex flex-col items-start justify-center p-8 sm:p-10 lg:p-12">
                <h3 className="text-2xl font-semibold text-accent">
                  {active.heading}
                </h3>
                <p className="mt-4 leading-[1.6] text-muted">{active.copy}</p>
                <Button className="mt-7">
                  Our {active.name} Service <span aria-hidden="true">↗</span>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-10 flex justify-center">
            <Button size="lg">
              View More Services &amp; Prices <span aria-hidden="true">↗</span>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
