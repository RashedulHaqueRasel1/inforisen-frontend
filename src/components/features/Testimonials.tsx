import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";

/**
 * Client Feedback (testimonials) — placeholder shell.
 * TODO: build out from the Figma design (carousel with arrows + gradient
 * progress bar, 5-star cards).
 */
const TESTIMONIALS = [
  {
    quote:
      "I've been using Inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
    name: "Zin Min Khant",
    role: "Business Owner",
  },
  {
    quote:
      "Fast delivery, honest pricing and support that actually replies. Our agency runs all client orders through this panel now.",
    name: "Emily",
    role: "Social Media Influencer",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          pill="Testimonial"
          title="Client feedback on our Cheap SMM Panel Services"
          description="Nothing speaks louder than the voices of satisfied customers."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.name}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <p className="text-accent" aria-label="5 out of 5 stars">
                ★★★★★
              </p>
              <blockquote className="mt-4 text-muted">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4">
                <p className="font-semibold text-foreground">{item.name}</p>
                <p className="text-sm text-muted">{item.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
