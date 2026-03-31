import Link from "next/link";
import { getAllPosts } from "@/lib/blog";

export const metadata = {
  title: "Blog | QuokaAI",
  description: "Thoughts on AI testing, metamorphic testing, RLHF calibration and the oracle problem.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <section className="pt-24 sm:pt-32 px-5 sm:px-10 pb-16 max-w-2xl mx-auto">
      <div className="text-[11px] font-semibold text-accent uppercase tracking-[1.5px] mb-2.5">Blog</div>
      <h1 className="font-serif text-[32px] font-medium leading-tight tracking-tight mb-2">
        Thinking out loud
      </h1>
      <p className="text-sm text-txt-secondary leading-relaxed mb-10">
        On AI testing, the oracle problem, and why quality engineering matters more than ever.
      </p>

      {posts.length === 0 ? (
        <div className="bg-card border border-[--border-subtle] rounded-[14px] p-8 text-center">
          <p className="text-txt-muted text-sm">
            No posts yet. Add markdown files to <code className="bg-white/5 px-1.5 py-0.5 rounded text-xs">content/blog/</code> to get started.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block bg-card border border-[--border-subtle] rounded-[14px] p-5 hover:border-[--border-accent] hover:bg-card-hover transition-all group"
            >
              <div className="flex items-center gap-2 mb-2">
                <time className="text-[11px] text-txt-muted uppercase tracking-wider">
                  {new Date(post.date).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </time>
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-accent-dim text-accent"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h2 className="font-semibold text-[17px] tracking-tight mb-1.5 group-hover:text-accent transition-colors">
                {post.title}
              </h2>
              <p className="text-[13px] text-txt-secondary leading-relaxed line-clamp-2">
                {post.excerpt}
              </p>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
