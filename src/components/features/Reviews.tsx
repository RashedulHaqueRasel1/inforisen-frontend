import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/common/Reveal";

const REVIEWS = [
  {
    platform: "Google",
    mark: "G",
    rating: "4.5/5",
    stars: "★★★★½",
    label: "Excellent 4.5 Stars",
    count: "250 Reviews",
  },
  {
    platform: "Trustpilot",
    mark: "★",
    rating: "4.5/5",
    stars: "★★★★½",
    label: "Excellent 4.5 Stars",
    count: "240 Reviews",
  },
  {
    platform: "Facebook",
    mark: "f",
    rating: "5/5",
    stars: "★★★★★",
    label: "Excellent 5 Stars",
    count: "235 Reviews",
  },
];

/** "Why Users Choose Us?" — review-score cards shown before Client Feedback. */
export default function Reviews() {
  return (
    <section className="py-[75px]">
      <Container>
        <Reveal>
          <SectionHeading
            pill="Why Choose Us"
            title={
              <>
                Why Users{" "}
                <span className="text-accent">Choose Us?</span>
              </>
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {REVIEWS.map((review, i) => (
            <Reveal key={review.platform} delay={i * 90} className="h-full">
              <div className="flex h-full flex-col items-center rounded-2xl border border-border bg-card p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-accent/50">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-accent-light to-accent-deep text-2xl font-extrabold text-white">
                  {review.mark}
                </span>
                <p className="mt-5 text-lg font-semibold text-foreground">
                  {review.platform}
                </p>
                <p
                  className="mt-2 text-xl tracking-[0.15em] text-accent"
                  aria-label={`${review.rating} stars`}
                >
                  {review.stars}
                </p>
                <p className="mt-2 font-mono text-3xl font-bold text-foreground">
                  {review.rating}
                </p>
                <p className="mt-1 text-sm text-muted">{review.label}</p>
                <p className="mt-1 text-xs text-muted">{review.count}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
