import Link from "next/link";
import Button from "@/components/ui/button";

const NAV_LINKS = [
  { label: "Home", href: "#" },
  { label: "Service", href: "#services" },
  { label: "API", href: "#features" },
  { label: "About Us", href: "#story" },
  { label: "Contact Us", href: "#contact" },
  { label: "Blog", href: "#blogs" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-[88px] w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="#" className="text-xl font-bold text-foreground">
          Inforisen
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            Sign Up
          </Button>
        </div>
      </div>
    </header>
  );
}
