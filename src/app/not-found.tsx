import Link from "next/link";

export default function NotFound() {
  return (
    <section className="pt-32 px-5 sm:px-10 pb-16 text-center max-w-md mx-auto">
      <div className="font-serif text-[64px] font-light text-txt-muted mb-4">404</div>
      <h1 className="font-serif text-2xl font-medium mb-2">Page not found</h1>
      <p className="text-sm text-txt-secondary mb-8">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="inline-block px-6 py-3 bg-accent text-deep font-semibold text-sm rounded-full"
      >
        Back to home
      </Link>
    </section>
  );
}
