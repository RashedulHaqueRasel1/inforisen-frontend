import Link from "next/link";

const QUICK_LINKS = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#services" },
  { label: "Sign Up", href: "#" },
];

const HELP_LINKS = [
  { label: "API", href: "#features" },
  { label: "Payment Method", href: "#payments" },
  { label: "Blog", href: "#blogs" },
  { label: "Tutorial Video", href: "#" },
];

const SERVICE_LINKS = [
  "Facebook SMM Panel",
  "Youtube SMM Channel",
  "TikTok SMM Channel",
  "X (Twitter) SMM Channel",
  "Telegram SMM Channel",
  "Spotify SMM Channel",
];

const SERVICE_AREAS = [
  "SMM Panel BD",
  "SMM Panel UK",
  "SMM Panel India",
  "SMM Panel Indonesia",
  "SMM Panel Thailand",
  "SMM Panel Pakistan",
];

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-black">
      <div className="mx-auto w-full max-w-[1400px] px-4 pt-[120px] pb-16 sm:px-6 lg:px-8">
        <p className="text-outline font-inter text-6xl font-extrabold tracking-tight select-none sm:text-8xl lg:text-9xl">
          Inforisen
        </p>
        <p className="mt-6 max-w-xl text-muted">
          We are the world&apos;s best and cheapest wholesale SMM Panel services
          provider. All of our panels are cost-effective and genuine, with no
          bots or fake content.
        </p>

        <div className="mt-8">
          <p className="text-sm font-semibold text-foreground">
            Follow Us On Social Media
          </p>
          <div className="mt-3 flex gap-2.5">
            {[
              { label: "Facebook", mark: "f" },
              { label: "Instagram", mark: "ig" },
              { label: "LinkedIn", mark: "in" },
              { label: "X", mark: "X" },
              { label: "YouTube", mark: "▶" },
              { label: "Telegram", mark: "✈" },
            ].map((social) => (
              <a
                key={social.label}
                href="#"
                aria-label={social.label}
                title={social.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-sm font-bold text-muted transition-all hover:border-accent hover:text-accent"
              >
                {social.mark}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-[120px] grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <h3 className="text-sm font-semibold text-foreground">Address</h3>
            <p className="mt-3 text-sm text-muted">
              Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh
            </p>
            <p className="mt-2 text-sm text-muted">info@dummy.com</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Quick Links</h3>
            <ul className="mt-3 space-y-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Help</h3>
            <ul className="mt-3 space-y-2">
              {HELP_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Our Services</h3>
            <ul className="mt-3 space-y-2">
              {SERVICE_LINKS.map((service) => (
                <li key={service} className="text-sm text-muted">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Service Area</h3>
            <ul className="mt-3 space-y-2">
              {SERVICE_AREAS.map((area) => (
                <li key={area} className="text-sm text-muted">
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom group — 2px gradient border #FDF5A6 -> #FF8A3D */}
        <div
          aria-hidden="true"
          className="mt-[120px] h-[2px] w-full bg-gradient-to-r from-[#fdf5a6] to-[#ff8a3d]"
        />
        <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-muted">
            &copy; Copyright 2026 Inforisen | Owned and Operated by IT ORM |
            Trade License (TRAD/CHTG/001212/2025)
          </p>
          <div className="flex gap-6">
            <Link
              href="#"
              className="text-xs text-muted transition-colors hover:text-foreground"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-xs text-muted transition-colors hover:text-foreground"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
