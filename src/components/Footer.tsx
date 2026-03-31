import Link from "next/link";

export function Footer() {
  return (
    <footer className="px-5 sm:px-10 py-8 border-t border-[--border-subtle] flex justify-between items-center">
      <div className="text-xs text-txt-muted">
        &copy; {new Date().getFullYear()} QuokaAI &middot; Bristol, UK
      </div>
      <div className="flex gap-4">
        <a href="https://linkedin.com/in/YOUR-PROFILE" target="_blank" rel="noopener" className="text-xs text-txt-muted hover:text-txt-secondary transition-colors">LinkedIn</a>
        <a href="https://github.com/YOUR-PROFILE" target="_blank" rel="noopener" className="text-xs text-txt-muted hover:text-txt-secondary transition-colors">GitHub</a>
        <Link href="/blog" className="text-xs text-txt-muted hover:text-txt-secondary transition-colors">Blog</Link>
      </div>
    </footer>
  );
}
