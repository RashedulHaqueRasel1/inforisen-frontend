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
    <footer className="border-t border-border bg-black">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-6xl font-bold tracking-tight text-foreground/10 select-none sm:text-8xl">
          Inforisen
        </p>
        <p className="mt-6 max-w-xl text-muted">
          We are the world&apos;s best and cheapest wholesale SMM Panel services
          provider. All of our panels are cost-effective and genuine, with no
          bots or fake content.
        </p>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <h3 className="text-sm font-semibold text-foreground">Address</h3>
            <p className="mt-3 text-sm text-muted">
              Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh
            </p>
            <p className="mt-2 text-sm text-muted">info@inforisen.com</p>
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

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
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
