import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/common/Reveal";

const DIR = "/images/reviews";

/** Figma px inside the 447px card -> container-query units, so the card scales. */
const u = (px: number) => `${px / 4.47}cqw`;

/* Each card has a faint orange beam (Figma 88x460 group) behind the logo. */
const CARDS = [
  {
    name: "Google",
    logo: { src: `${DIR}/google.svg`, w: 233, h: 80, top: 55 },
    beam: { src: `${DIR}/beam-1.svg`, left: -141.58, top: 15.45, boxW: 408.946, boxH: 363.094, transform: "rotate(-130deg)" },
  },
  {
    name: "Trustpilot",
    logo: { src: `${DIR}/trustpilot.svg`, w: 268, h: 62, top: 55 },
    beam: { src: `${DIR}/beam-2.svg`, left: 179, top: 32, boxW: 88, boxH: 460, transform: "scaleY(-1)" },
  },
  {
    name: "Facebook",
    logo: { src: `${DIR}/facebook.svg`, w: 248, h: 48, top: 67 },
    beam: { src: `${DIR}/beam-3.svg`, left: 177.69, top: 15.45, boxW: 408.946, boxH: 363.094, transform: "rotate(-50deg) scaleY(-1)" },
  },
];

/* Figma "Why Users Choose Us?" (1:11260): 1920x600, padding 80, gap 60. */
export default function Reviews() {
  return (
    <section className="relative overflow-x-clip py-20 lg:min-h-[600px]">
      {/* eslint-disable @next/next/no-img-element */}
      <img
        src={`${DIR}/bg.jpg`}
        alt=""
        className="pointer-events-none absolute top-0 left-1/2 h-[600px] w-[1920px] max-w-none -translate-x-1/2"
      />
      <div className="relative mx-auto flex w-full max-w-[1464px] flex-col items-center gap-[60px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading sparkles pill="Why Choose Us" title="Why Users Choose Us?" />
        </Reveal>
        <div className="flex w-full flex-wrap justify-center gap-[30px] lg:flex-nowrap">
          {CARDS.map((card, i) => (
            <Reveal key={card.name} delay={i * 80} className="w-full max-w-[447px] min-w-0">
              <div
                role="img"
                aria-label={`Rated 5 out of 5 stars on ${card.name}`}
                className="@container relative aspect-[447/245] w-full overflow-clip rounded-[20px] border border-[#fdf5a6]"
              >
                <img
                  src={`${DIR}/card-noise.png`}
                  alt=""
                  className="absolute inset-0 size-full object-cover opacity-5 mix-blend-overlay"
                />
                <div className="absolute inset-0">
                  <div
                    className="absolute flex items-center justify-center"
                    style={{ left: u(card.beam.left), top: u(card.beam.top), width: u(card.beam.boxW), height: u(card.beam.boxH) }}
                  >
                    <div className="relative shrink-0" style={{ width: u(88), height: u(460), transform: card.beam.transform }}>
                      <img src={card.beam.src} alt="" className="absolute top-[-4.35%] left-[-22.73%] h-[108.7%] w-[145.46%] max-w-none" />
                    </div>
                  </div>
                  <img
                    src={card.logo.src}
                    alt=""
                    className="absolute left-1/2 -translate-x-1/2"
                    style={{ top: u(card.logo.top), width: u(card.logo.w), height: u(card.logo.h) }}
                  />
                  <img src={`${DIR}/stars.svg`} alt="" className="absolute left-1/2 -translate-x-1/2" style={{ top: u(147), width: u(176), height: u(32) }} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      {/* eslint-enable @next/next/no-img-element */}
    </section>
  );
}
