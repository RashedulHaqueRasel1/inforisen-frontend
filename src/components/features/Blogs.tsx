import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Button from "@/components/ui/button";

/**
 * Blogs — placeholder shell.
 * TODO: build out from the Figma design (3 blog cards with cover visuals,
 * tag, date "Sunday, 08 Mar 2026" and "Read More" links).
 */
const POSTS = [
  {
    tag: "Smm Panel",
    title: "What is SMM Panel? Why SMM Panels are important in 2024?",
    date: "Sunday, 08 Mar 2026",
  },
  {
    tag: "Marketing",
    title: "Buy the Best and Cheapest TikTok SMM Panel Service in Thailand",
    date: "Sunday, 08 Mar 2026",
  },
  {
    tag: "Smm Panel",
    title:
      "Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh",
    date: "Sunday, 08 Mar 2026",
  },
];

export default function Blogs() {
  return (
    <section id="blogs" className="py-20">
      <Container>
        <SectionHeading pill="Our Blogs" title="Recently Posted Blog" />

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {POSTS.map((post) => (
            <article
              key={post.title}
              className="overflow-hidden rounded-2xl border border-border bg-card"
            >
              <div className="flex h-44 items-center justify-center bg-gradient-to-br from-accent/30 to-accent-deep/20">
                <span className="rounded-full bg-card px-3 py-1 text-xs font-semibold text-accent">
                  {post.tag}
                </span>
              </div>
              <div className="p-6">
                <p className="text-xs text-muted">{post.date}</p>
                <h3 className="mt-2 text-lg font-semibold text-foreground">
                  {post.title}
                </h3>
                <p className="mt-4 text-sm font-semibold text-accent">
                  Read More
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button>View Our All Blog Post</Button>
        </div>
      </Container>
    </section>
  );
}
