import type { CSSProperties } from "react";
import Button, { ArrowUpRight } from "@/components/ui/button";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/common/Reveal";
import CountUp from "@/components/common/CountUp";

/* Orbit visual (Figma 1:10660) is 1400x524. Positions use container-query
 * units (1cqw = 14px at full width) so it scales as one piece. */
const u = (px: number) => `${(px / 14).toFixed(4)}cqw`;

const DIR = "/images/payments";

/* Logo bubbles: 80px circle at (x, y), logo box inside it. */
const LOGOS = [
  { name: "DBL Nexus Pay", x: 659, y: 180, src: `${DIR}/nexus-pay.png`, logo: [674, 195, 50, 50] },
  { name: "UnionPay", x: 659, y: 428, src: `${DIR}/unionpay.svg`, logo: [674, 443, 50, 50] },
  { name: "Mastercard", x: 1046, y: 92, src: `${DIR}/mastercard.svg`, logo: [1061, 117, 50, 30] },
  { name: "American Express", x: 290, y: 92, src: `${DIR}/american-express.svg`, logo: [305, 107, 50, 50] },
  { name: "Visa", x: 124, y: 353, src: `${DIR}/visa.svg`, logo: [134, 379, 60, 33] },
  { name: "Upay", x: 1216, y: 353, src: `${DIR}/upay.png`, logo: [1231.02, 368, 50, 50] },
  { name: "bKash", x: 436, y: 289, src: `${DIR}/bkash.svg`, logo: [446, 315, 60, 27] },
  { name: "Nagad", x: 882, y: 293, src: `${DIR}/nagad.svg`, logo: [892, 313, 60, 40] },
];

/* Small white "comet" dots on the rings: box position, box size, rotation. */
const DOTS = [
  { x: 778.27, y: 201.02, size: 12.734, rotate: 176.38 },
  { x: 386, y: 159, size: 12.734, rotate: 176.38 },
  { x: 688, y: 329.95, size: 12.048, rotate: -179.77 },
  { x: 184, y: 239, size: 12.048, rotate: -179.77 },
  { x: 1059.5, y: 289.34, size: 14.498, rotate: 166.32 },
  { x: 823.38, y: 448.02, size: 12.617, rotate: 176.97 },
  { x: 357, y: 428, size: 12.617, rotate: 176.97 },
];

const box = (x: number, y: number, w: number, h: number): CSSProperties => ({
  left: u(x),
  top: u(y),
  width: u(w),
  height: u(h),
});

function Orbit() {
  return (
    <div className="@container relative aspect-[1400/524] w-full" aria-hidden="true">
      {/* eslint-disable @next/next/no-img-element */}
      <img src={`${DIR}/orbits.svg`} alt="" className="absolute max-w-none" style={box(0, -26, 1400, 484)} />
      {DOTS.map((dot, i) => (
        <span
          key={i}
          className="absolute flex items-center justify-center"
          style={box(dot.x, dot.y, dot.size, dot.size)}
        >
          <span
            className="relative shrink-0 bg-white"
            style={{ width: u(12), height: u(12), borderRadius: u(12), rotate: `${dot.rotate}deg` }}
          >
            <span
              className="absolute top-1/4 right-3/4 bottom-1/4 left-[-25%] bg-white"
              style={{ borderRadius: u(6) }}
            />
          </span>
        </span>
      ))}
      {LOGOS.map((logo) => (
        <span key={logo.name}>
          <img
            src={`${DIR}/logo-circle.svg`}
            alt=""
            className="absolute max-w-none"
            style={box(logo.x - 14, logo.y - 14, 109, 109)}
          />
          <img
            src={logo.src}
            alt=""
            className="absolute max-w-none object-cover"
            style={box(logo.logo[0], logo.logo[1], logo.logo[2], logo.logo[3])}
          />
        </span>
      ))}
      {/* eslint-enable @next/next/no-img-element */}
    </div>
  );
}

/* Figma "Payment Methods" (1:10636): 1400x843. */
export default function Payments() {
  return (
    <section
      id="payments"
      className="relative mx-auto mt-[150px] flex w-full max-w-[1464px] flex-col items-center px-4 sm:px-6 lg:px-8"
    >
      <Reveal className="w-full max-w-[885px]">
        <div className="flex flex-col items-center gap-8">
          <SectionHeading
            sparkles
            pill="Payment Methods"
            title={
              <>
                <span className="text-accent">
                  <CountUp target={10} suffix="+" /> Payment Methods Available
                </span>
                <br />
                For International User and Local Users
              </>
            }
            description={
              <p>
                Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, Upay, OK Wallet,
                Tap, Islamic Wallet, CellFin, MTB, CityTouch, Dmoney, MCash, DBL Nexus, and
                MeghnaPlay — all accepted. <br className="hidden md:block" />
                Every transaction is verified through Pay Station and EPS gateways.
              </p>
            }
            descriptionClassName="max-w-[673px]"
          />
          <Button size="lg">
            Create An Account
            <ArrowUpRight />
          </Button>
        </div>
      </Reveal>

      <Reveal delay={120} className="w-full">
        <Orbit />
      </Reveal>
    </section>
  );
}
