import SectionHeading from "@/components/ui/section-heading";
import Button, { ArrowUpRight } from "@/components/ui/button";
import Reveal from "@/components/common/Reveal";

const DIR = "/images/blogs";

/* Figma "Our Blogs" (1:11705). Each photo sits in a 446x326, radius-20 frame;
 * `img` is the photo's Figma box relative to that frame. */
const POSTS = [
  {
    tag: "Smm Panel",
    date: "Sunday, 08 Mar 2026",
    title: "What is SMM Panel? Why SMM Panels are important in 2024?",
    excerpt:
      "In today's digital age, Social Media Marketing (SMM) is a fundamental part of any marketing strategy. A Social Media Marketing panel (SMM Panel) is a...",
    img: { src: `${DIR}/photo-1.webp`, left: 0, width: 446 },
  },
  {
    tag: "Marketing",
    date: "Sunday, 08 Mar 2026",
    title: "Buy the Best and Cheapest TikTok SMM Panel Service in Thailand from",
    excerpt:
      "Welcome to the most complete guide on TikTok SMM Panels! If you want to improve your TikTok presence, gain more followers, likes, views, and comments,...",
    img: { src: `${DIR}/photo-2.webp`, left: -74, width: 595 },
  },
  {
    tag: "Smm Panel",
    date: "Sunday, 08 Mar 2026",
    title: "Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh",
    excerpt:
      "Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! Here is the most complete guidance about the F...",
    img: { src: `${DIR}/photo-3.webp`, left: -90, width: 626 },
  },
];

const pct = (px: number, of: number) => `${(px / of) * 100}%`;

export default function Blogs() {
  return (
    <section id="blogs" className="mx-auto mt-[150px] flex w-full max-w-[1464px] flex-col items-center gap-[60px] px-4 sm:px-6 lg:min-h-[928px] lg:px-8">
      <Reveal>
        <SectionHeading
          sparkles
          pill="Our Blogs"
          title={
            <>
              Recently Posted <span className="text-accent">Blog</span>
            </>
          }
          description={
            <p>
              This section addresses frequently asked questions to help you better understand our
              services, <br className="hidden md:block" />
              timelines, and how we deliver consistent, high-quality results.
            </p>
          }
        />
      </Reveal>

      <div className="grid w-full grid-cols-1 gap-x-[31px] gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {POSTS.map((post, i) => (
          <Reveal key={post.title} delay={i * 80}>
            <article className="group flex flex-col gap-6">
              <div className="relative aspect-[446/326] w-full overflow-hidden rounded-[20px] bg-[#09090b]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.img.src}
                  alt=""
                  loading="eager"
                  decoding="async"
                  className="absolute max-w-none object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  style={{
                    top: pct(-14, 326),
                    left: pct(post.img.left, 446),
                    width: pct(post.img.width, 446),
                    height: pct(340, 326),
                  }}
                />
                <span className="absolute right-[30px] bottom-6 rounded-3xl bg-[#f7f2f2] px-3 py-1 text-xs leading-[1.5] font-medium text-accent">
                  {post.tag}
                </span>
              </div>
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <div className="flex flex-col gap-1">
                    <p className="text-sm font-medium text-accent">{post.date}</p>
                    <h3 className="text-xl leading-[1.5] font-semibold text-[#f7f2f2]">{post.title}</h3>
                  </div>
                  <p className="text-sm leading-[1.5] text-[#d2d2d2]">{post.excerpt}</p>
                </div>
                <a
                  href="#blogs"
                  className="flex w-fit items-center gap-2 py-1 text-base leading-[1.5] font-semibold text-accent hover:underline"
                >
                  Read More
                  <span className="sr-only">: {post.title}</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${DIR}/arrow-orange.svg`} alt="" className="size-4" />
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Button size="lg">
        View Our All Blog Post
        <ArrowUpRight />
      </Button>
    </section>
  );
}
