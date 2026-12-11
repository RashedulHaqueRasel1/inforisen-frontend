import Link from "next/link";

const DIR = "/images/footer";

const SOCIALS = [
  { label: "Facebook", icon: `${DIR}/facebook.webp` },
  { label: "Instagram", icon: `${DIR}/instagram.webp` },
  { label: "LinkedIn", icon: `${DIR}/linkedin.webp` },
  { label: "X (Twitter)", icon: `${DIR}/x.webp` },
  { label: "TikTok", icon: `${DIR}/tiktok.webp` },
  { label: "Telegram", icon: `${DIR}/telegram.webp` },
];

const COLUMNS = [
  {
    title: "Quick Links",
    className: "lg:w-[124px]",
    links: [
      { label: "Home", href: "#home" },
      { label: "Services", href: "#services" },
      { label: "Sign Up", href: "#" },
    ],
  },
  {
    title: "Help",
    className: "lg:w-[124px]",
    links: [
      { label: "API", href: "#features" },
      { label: "Payment Method", href: "#payments" },
      { label: "Blog", href: "#blogs" },
      { label: "Tutorial Video", href: "#" },
    ],
  },
  {
    title: "Our Services",
    links: [
      "Facebook SMM Panel",
      "Youtube SMM Channel",
      "TikTok SMM Channel",
      "X(Twitter) SMM Channel",
      "Telegram SMM Channel",
      "Spotify SMM Channel",
    ].map((label) => ({ label, href: "#services" })),
  },
  {
    title: "Service Area",
    links: [
      "SMM Panel BD",
      "SMM Panel UK",
      "SMM Panel India",
      "SMM Panel Indonesia",
      "SMM Panel Thailand",
      "SMM Panel Pakistan",
    ].map((label) => ({ label, href: "#countries" })),
  },
];

/* Figma "Footer-Dark" (1:12369): 1920x1133, pt 120, gap 120 between the
 * 1400px content and the outlined "Inforisen" wordmark with glass stripes. */
export default function Footer() {
  return (
    <footer id="contact" className="relative mt-[150px] flex flex-col items-center gap-[120px] overflow-hidden bg-black pt-[120px]">
      {/* eslint-disable @next/next/no-img-element */}
      <img
        src={`${DIR}/flare.webp`}
        alt=""
        className="pointer-events-none absolute top-0 left-1/2 h-full w-[1920px] max-w-none -translate-x-1/2 object-cover"
      />

      <div className="relative mx-auto flex w-full max-w-[1464px] flex-col gap-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 border-b border-[#fdf5a6] pb-6 lg:h-[147px] lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col items-start gap-4">
            <span className="relative block h-12 w-[275.394px]">
              <img src={`${DIR}/logo.svg`} alt="Inforisen" className="absolute top-[-4.19%] left-[-0.73%] h-[108.38%] w-[101.46%] max-w-none" />
            </span>
            <p className="max-w-[480px] text-sm leading-[1.5] text-[#d2d2d2]">
              We are the World&apos;s best and cheapest wholesale SMM Panel services provider. All of
              our panels are cost-effective and genuine, with no bots or fake content.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3">
            <p className="text-lg leading-6 text-accent">Follow Us On Social Media</p>
            <ul className="flex flex-wrap gap-2">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href="#"
                    aria-label={s.label}
                    className="flex size-11 items-center justify-center rounded-lg border border-[#fdf5a6] bg-primary-black transition-colors hover:bg-[#3a3334] sm:size-10"
                  >
                    <img src={s.icon} alt="" className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:flex lg:items-start lg:justify-between">
          <div className="col-span-2 flex flex-col gap-5 sm:col-span-3 lg:w-[254px]">
            <div className="flex flex-col gap-3">
              <p className="text-lg leading-[1.5] font-semibold text-accent">Address</p>
              <address className="text-base leading-[1.5] text-[#d2d2d2] not-italic">
                Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh
              </address>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-lg leading-[1.5] font-semibold text-accent">Email</p>
              <a href="mailto:info@dummy.com" className="w-fit text-base leading-[1.5] text-[#d2d2d2] hover:text-accent">
                info@dummy.com
              </a>
            </div>
          </div>
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title} className={col.className}>
              <p className="mb-6 text-lg leading-[1.5] font-semibold whitespace-nowrap text-accent">{col.title}</p>
              <ul className="flex flex-col gap-3.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-base leading-[1.5] whitespace-nowrap text-[#d2d2d2] transition-colors hover:text-accent">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col gap-4 text-sm leading-[1.5] text-[#f7f2f2] lg:h-[21px] lg:flex-row lg:items-center lg:justify-between">
          <p>
            © Copyright 2026 inforisen | Owned and Operated by IT ORM | Trade License
            (TRAD/CHTG/001212/2025)
          </p>
          <div className="flex gap-5 whitespace-nowrap">
            <Link href="#" className="hover:text-accent">Privacy Policy</Link>
            <Link href="#" className="hover:text-accent">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>

      {/* Outlined wordmark (1094.92x190.84) with six 40px frosted glass stripes starting 124px down. */}
      <div
        aria-hidden="true"
        className="relative h-[calc(364px*0.32)] w-[calc(1920px*0.32)] shrink-0 sm:h-[calc(364px*0.5)] sm:w-[960px] lg:h-[364px] lg:w-[1920px]"
      >
        <div className="absolute top-0 left-0 h-[364px] w-[1920px] origin-top-left scale-[0.32] sm:scale-50 lg:scale-100">
          <span className="absolute top-0 left-[413px] block h-[190.84px] w-[1094.921px]">
            <img src={`${DIR}/wordmark.svg`} alt="" className="absolute top-[-4.19%] left-[-0.73%] h-[108.38%] w-[101.46%] max-w-none" />
          </span>
          <div className="pointer-events-none absolute top-[124px] left-0 flex w-full flex-col">
            {Array.from({ length: 6 }, (_, i) => (
              <div
                key={i}
                className="relative h-10 w-full border-t border-white/[0.07] bg-gradient-to-b from-white/[0.025] via-transparent to-black/10 shadow-[inset_0_3px_4px_0_rgba(255,255,255,0.08)] backdrop-blur-[2.5px]"
              >
                <div className="absolute inset-0 bg-white/[0.02] mix-blend-overlay" />
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* eslint-enable @next/next/no-img-element */}
    </footer>
  );
}
