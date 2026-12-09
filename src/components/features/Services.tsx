import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Button from "@/components/ui/button";

/**
 * SMM Panel Services — placeholder shell.
 * TODO: build out from the Figma design (platform tab pills, showcase card
 * with image + "Best SMM Panel for Facebook" copy, "View More" button).
 */
const PLATFORMS = [
  "Facebook",
  "Instagram",
  "YouTube",
  "LinkedIn",
  "X (Twitter)",
  "TikTok",
  "Telegram",
  "Spotify",
  "Sound Cloud",
  "Threads",
  "Discord",
  "Traffic",
  "Shopee",
];

export default function Services() {
  return (
    <section id="services" className="py-20">
      <Container>
        <SectionHeading
          pill="SMM Panel Services"
          title={
            <>
              Our Affordable SMM Panel Services for{" "}
              <span className="text-accent">Your Brand Success</span>
            </>
          }
          description="Our social media marketing panel services cover every major platform at prices starting at $0.01. Resellers, creators, and businesses use our panel to grow their follower base, increase engagement, and drive conversions without overspending on social media marketing."
        />

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {PLATFORMS.map((platform, index) => (
            <span
              key={platform}
              className={
                index === 0
                  ? "rounded-full bg-gradient-to-r from-accent-light via-accent to-accent-deep px-5 py-2 text-sm font-semibold text-white"
                  : "rounded-full border border-border bg-card px-5 py-2 text-sm font-medium text-muted"
              }
            >
              {platform}
            </span>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button>View More Services &amp; Prices</Button>
        </div>
      </Container>
    </section>
  );
}
