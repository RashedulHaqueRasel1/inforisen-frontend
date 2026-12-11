import Button, { LockIcon } from "@/components/ui/button";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/common/Reveal";

/**
 * Light beams behind the section (Figma 1:11218-1:11226). Each beam is a
 * vertical orange fade rotated 25.32deg; `x` is the offset of its bounding box
 * centre from the section centre.
 */
const BEAMS = [
  { x: 702.86, top: -131, boxW: 467.714, boxH: 764.919, w: 150.866, h: 774.823, blur: 40, from: 0.24 },
  { x: 577.84, top: -204, boxW: 405.678, boxH: 783.093, w: 50.199, h: 842.55, blur: 20, from: 0.28 },
  { x: 439.41, top: -280.39, boxW: 492.818, boxH: 824.316, w: 146.598, h: 842.55, blur: 40, from: 0.24 },
  { x: 99.44, top: -247, boxW: 642.875, boxH: 895.303, w: 312.598, h: 842.55, blur: 60, from: 0.14 },
  { x: -154.53, top: -472, boxW: 647.024, boxH: 1119.739, w: 167.193, h: 1159.619, blur: 50, from: 0.26 },
  { x: -296.95, top: -204.6, boxW: 390.099, boxH: 775.723, w: 32.965, h: 842.55, blur: 10, from: 0.12 },
  { x: -451.4, top: -156.22, boxW: 437.203, boxH: 798.006, w: 85.073, h: 842.55, blur: 40, from: 0.2 },
  { x: -718.4, top: -206, boxW: 437.203, boxH: 798.006, w: 85.073, h: 842.55, blur: 40, from: 0.2 },
  { x: -584.4, top: -170, boxW: 437.203, boxH: 798.006, w: 85.073, h: 842.55, blur: 40, from: 0.18 },
];

/* Figma "Want-to-Earn-Money-with-Affiliate-&-Child-Panel-in-Bangladesh?" (1:11215): 1920x674. */
export default function Affiliate() {
  return (
    <section id="affiliate" className="relative flex items-center overflow-clip bg-black py-16 lg:min-h-[674px] lg:py-0">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/affiliate/bg-vector.svg"
          alt=""
          className="absolute top-[0.7px] left-[calc(50%+56.86px)] h-[651.303px] w-[1285.723px] max-w-none -translate-x-1/2"
        />
        {BEAMS.map((b) => (
          <div
            key={`${b.x}-${b.top}`}
            className="absolute flex -translate-x-1/2 items-center justify-center"
            style={{ left: `calc(50% + ${b.x}px)`, top: b.top, width: b.boxW, height: b.boxH }}
          >
            <div
              className="shrink-0 rotate-[25.32deg]"
              style={{
                width: b.w,
                height: b.h,
                filter: `blur(${b.blur}px)`,
                backgroundImage: `linear-gradient(to bottom, rgba(255,138,61,${b.from}), rgba(255,138,61,0))`,
              }}
            />
          </div>
        ))}
      </div>

      <div className="relative mx-auto flex w-full max-w-[1464px] flex-col items-center gap-12 px-4 sm:px-6 lg:flex-row lg:justify-between lg:px-8">
        <Reveal className="w-full lg:w-[520px] lg:shrink-0">
          <div className="flex flex-col items-start gap-8">
            <SectionHeading
              align="left"
              sparkles
              pill="Affiliate & Child Panel"
              title={
                <span className="text-accent">
                  <span className="text-white">Want To Earn Money With</span> Affiliate{" "}
                  <br className="hidden lg:block" />
                  &amp; Child Panel In Bangladesh?
                </span>
              }
              descriptionClassName="flex max-w-[520px] flex-col gap-2"
              description={
                <>
                  <p>
                    If you&rsquo;re interested in partnering with us and starting to earn through our
                    Affiliate or Child Panel program, this is the perfect opportunity for you. We
                    provide high profit margins, a private child panel setup, and a super easy
                    earning system — even if you have no technical skills.
                  </p>
                  <p>Contact Us Now &amp; Start Earning Instantly (Limited Offer).</p>
                </>
              }
            />
            <Button size="lg">
              <LockIcon />
              Sign Up for Free
            </Button>
          </div>
        </Reveal>

        <Reveal delay={120} className="w-full max-w-[557px] lg:shrink-0">
          {/* 557x586 composition, laid out in % so it scales down on small screens. */}
          <div className="@container relative aspect-[557/586] w-full">
            <div className="absolute top-[13.82%] left-[11.85%] h-[71.5%] w-[75.22%] rounded-[7.18cqw] bg-gradient-to-r from-[#d87f16] via-[#ff6b00] via-[50.481%] to-[#82330c] shadow-[0_8px_32px_0_rgba(255,107,0,0.5)]" />
            {/* eslint-disable @next/next/no-img-element */}
            <img
              src="/images/affiliate/character.webp"
              alt="Smiling woman in an orange suit giving two thumbs up"
              className="absolute top-0 left-[19.57%] h-[85.32%] w-[59.78%] object-cover object-top"
            />
            <img
              src="/images/affiliate/panel-icon.png"
              alt=""
              className="absolute top-[51.88%] left-[-2.87%] h-[45.05%] w-[47.4%] object-cover"
            />
            <img
              src="/images/affiliate/network.png"
              alt=""
              className="absolute top-[4.61%] left-[56.37%] h-[38.05%] w-[40.04%] -scale-x-100 object-cover"
            />
            {/* eslint-enable @next/next/no-img-element */}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
