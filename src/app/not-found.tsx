import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center text-foreground">
      <p className="text-sm font-semibold tracking-widest text-accent uppercase">
        404
      </p>
      <h1 className="mt-4 text-4xl font-bold">Page not found</h1>
      <p className="mt-2 max-w-md text-muted">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-gradient-to-r from-accent-light via-accent to-accent-deep px-6 py-3 text-sm font-semibold text-white"
      >
        Back to home
      </Link>
    </main>
  );
}
