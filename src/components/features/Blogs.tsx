import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Button from "@/components/ui/button";
import Reveal from "@/components/common/Reveal";
import { cn } from "@/lib/utils";

const POSTS = [
  {
    tag: "Smm Panel",
    title: "What is SMM Panel? Why SMM Panels are important in 2024?",
    date: "Sunday, 08 Mar 2026",
    coverClass: "from-[#312e81] via-[#4c1d95] to-[#1e1b4b]",
    coverMark: "?",
  },
  {
    tag: "Marketing",
    title: "Buy the Best and Cheapest TikTok SMM Panel Service in Thailand",
    date: "Sunday, 08 Mar 2026",
    coverClass: "from-[#831843] via-[#db2777] to-[#500724]",
    coverMark: "♪",
  },
  {
    tag: "Smm Panel",
    title:
      "Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh",
    date: "Sunday, 08 Mar 2026",
    coverClass: "from-[#581c87] via-[#7e22ce] to-[#2e1065]",
    coverMark: "f",
  },
];

export default function Blogs() {
  return (
    <section id="blogs" className="py-[75px]">
      <Container>
        <Reveal>
          <SectionHeading pill="Our Blogs" title="Recently Posted Blog" />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {POSTS.map((post, i) => (
            <Reveal key={post.title} delay={i * 90} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/50">
                <div
                  className={cn(
                    "relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br",
                    post.coverClass,
                  )}
                >
                  <div
                    aria-hidden="true"
                    className="bg-dots absolute inset-0 opacity-25"
                  />
                  <span
                    aria-hidden="true"
                    className="relative font-mono text-7xl font-extrabold text-white/25 transition-transform duration-300 group-hover:scale-110"
                  >
                    {post.coverMark}
                  </span>
                  <span className="absolute top-4 left-4 rounded-full bg-black/40 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                    {post.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs text-muted">{post.date}</p>
                  <h3 className="mt-2 text-lg leading-snug font-semibold text-foreground">
                    {post.title}
                  </h3>
                  <p className="mt-4 text-sm font-semibold text-accent">
                    Read More <span aria-hidden="true">↗</span>
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-10 flex justify-center">
            <Button size="lg">
              View Our All Blog Post <span aria-hidden="true">↗</span>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
