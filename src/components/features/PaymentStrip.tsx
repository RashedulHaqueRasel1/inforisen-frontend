import { cn } from "@/lib/utils";

const DIR = "/images/payments/logos";

interface Logo {
  name: string;
  src: string;
  w: number;
  h: number;
  rounded?: boolean;
  /** Card uses the full-strength "flash" glow instead of the 50% one. */
  bright?: boolean;
}

const L = {
  visa: { name: "Visa", src: `${DIR}/visa.svg`, w: 72, h: 40 },
  mastercard: { name: "Mastercard", src: `${DIR}/mastercard.svg`, w: 66, h: 40 },
  amex: { name: "American Express", src: `${DIR}/amex.svg`, w: 107, h: 30 },
  unionpay: { name: "UnionPay", src: `${DIR}/unionpay.svg`, w: 63, h: 40 },
  unionpay2: { name: "UnionPay", src: `${DIR}/unionpay-2.svg`, w: 63, h: 40 },
  bkash: { name: "bKash", src: `${DIR}/bkash.svg`, w: 90, h: 40 },
  nagad: { name: "Nagad", src: `${DIR}/nagad.svg`, w: 90, h: 40 },
  rocket: { name: "Rocket", src: `${DIR}/rocket.webp`, w: 66, h: 40 },
  upay: { name: "Upay", src: `${DIR}/upay.webp`, w: 55, h: 55 },
  ok: { name: "OK Wallet", src: `${DIR}/ok.webp`, w: 76, h: 50 },
  tap: { name: "Tap", src: `${DIR}/tap.webp`, w: 50, h: 50 },
  islamic: { name: "Islamic Wallet", src: `${DIR}/islamic.webp`, w: 70, h: 50, rounded: true },
  cellfin: { name: "CellFin", src: `${DIR}/cellfin.webp`, w: 92, h: 45, rounded: true },
  mtb: { name: "MTB", src: `${DIR}/mtb.webp`, w: 100, h: 25 },
  citytouch: { name: "CityTouch", src: `${DIR}/citytouch.webp`, w: 60, h: 60 },
  dmoney: { name: "Dmoney", src: `${DIR}/dmoney.webp`, w: 120, h: 25 },
  mcash: { name: "MCash", src: `${DIR}/mcash.webp`, w: 102, h: 40 },
  nexus: { name: "DBL Nexus", src: `${DIR}/nexus.webp`, w: 80, h: 40 },
  meghna: { name: "MeghnaPay", src: `${DIR}/meghna.webp`, w: 80, h: 80 },
} satisfies Record<string, Logo>;

/* Figma "Payments" (1:11779): Pay Station (1:11780) and EPS (1:11940). */
const PAY_STATION: Logo[][] = [
  [L.visa, L.mastercard, L.amex, L.unionpay, L.bkash, L.nagad, L.rocket, L.upay],
  [L.ok, L.tap, L.islamic, L.cellfin, L.mtb, L.citytouch, L.dmoney, { ...L.mcash, bright: true }],
];
const EPS: Logo[][] = [
  [L.visa, L.mastercard, L.amex, L.nexus, L.unionpay2, L.rocket, L.ok],
  [{ ...L.bkash, bright: true }, L.tap, L.meghna, L.nagad, L.mcash, L.upay, L.cellfin],
];

function LogoCard({ logo }: { logo: Logo }) {
  return (
    <li className="relative flex h-[100px] items-center justify-center overflow-clip rounded-xl border border-pill-border bg-black">
      {/* eslint-disable @next/next/no-img-element */}
      <img
        src={logo.bright ? `${DIR}/flash-bright.svg` : `${DIR}/flash.svg`}
        alt=""
        className={cn("pointer-events-none absolute top-[-1px] left-[-26px] size-[221px] max-w-none rotate-180", !logo.bright && "opacity-50")}
      />
      <img
        src={logo.src}
        alt={logo.name}
        loading="eager"
        decoding="async"
        className={cn("relative max-w-[80%] object-contain", logo.rounded && "rounded-lg")}
        style={{ width: logo.w, height: logo.h }}
      />
      {/* eslint-enable @next/next/no-img-element */}
    </li>
  );
}

function LogoGrid({ rows, cols }: { rows: Logo[][]; cols: 7 | 8 }) {
  return (
    <div className="flex flex-col gap-10">
      {rows.map((row, i) => (
        <ul
          key={i}
          className={cn(
            "grid grid-cols-2 gap-3 sm:grid-cols-4",
            cols === 8 ? "lg:grid-cols-8" : "lg:grid-cols-7",
          )}
        >
          {row.map((logo, j) => (
            <LogoCard key={`${logo.name}-${j}`} logo={logo} />
          ))}
        </ul>
      ))}
    </div>
  );
}

/**
 * Accepted payment gateways. Each panel has a 2px orange frame; its label
 * (a black tab) sits on the top border, as in Figma.
 */
export default function PaymentStrip() {
  return (
    <section
      id="gateways"
      aria-label="Accepted payment gateways"
      className="mx-auto mt-[150px] flex w-full max-w-[1464px] flex-col gap-[150px] px-4 sm:px-6 lg:px-8"
    >
      <div className="relative">
        <div className="rounded-[20px] border-2 border-accent p-5 pt-12 sm:p-10 lg:h-[320px]">
          <LogoGrid rows={PAY_STATION} cols={8} />
        </div>
        <div className="absolute top-[-62px] left-6 h-[87px] w-[210px] rounded-2xl bg-black sm:left-[120px]">
          <p className="absolute top-[18px] left-5 -translate-y-1/2 text-base leading-[1.5] font-bold text-[#f7f2f2]">
            Verified by
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${DIR}/paystation.webp`}
            alt="Pay Station"
            className="absolute top-[30px] left-[calc(50%+0.5px)] h-[57px] w-[183px] -translate-x-1/2"
          />
        </div>
      </div>

      <div className="relative rounded-[20px] border-2 border-accent bg-black p-5 pt-16 sm:p-10 lg:h-[320px]">
        <LogoGrid rows={EPS} cols={7} />
        {/* Label tabs: "Pay With" (210x75, top -45) and the EPS logo (200x108, top -78). */}
        <div className="absolute top-[-78px] left-4 flex origin-top-left items-start max-sm:scale-[0.7] sm:left-[120px]">
          <div className="relative mt-[33px] h-[75px] w-[210px] rounded-2xl bg-black">
            <p className="absolute top-[37px] left-[18px] -translate-y-1/2 text-[40px] leading-[1.5] font-bold whitespace-nowrap text-[#0d6b4f]">
              Pay With
            </p>
          </div>
          <div className="flex h-[108px] w-[200px] items-center justify-center rounded-2xl bg-black">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${DIR}/eps.webp`} alt="EPS" className="h-[108px] w-[178px] max-w-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
