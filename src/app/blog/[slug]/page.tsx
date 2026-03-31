import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/lib/blog";

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Not Found | QuokaAI" };
  return {
    title: `${post.title} | QuokaAI`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="pt-24 sm:pt-32 px-5 sm:px-10 pb-16 max-w-2xl mx-auto">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-xs text-txt-muted hover:text-txt-secondary transition-colors mb-8"
      >
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M10 4l-4 4 4 4" />
        </svg>
        Back to blog
      </Link>

      <div className="flex items-center gap-2 mb-4">
        <time className="text-[11px] text-txt-muted uppercase tracking-wider">
          {new Date(post.date).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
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

      <h1 className="font-serif text-[32px] sm:text-[40px] font-medium leading-tight tracking-tight mb-8">
        {post.title}
      </h1>

      <div
        className="prose-blog text-[15px]"
        dangerouslySetInnerHTML={{ __html: post.htmlContent || "" }}
      />

      <div className="mt-12 pt-8 border-t border-[--border-subtle]">
        <Link
          href="/contact"
          className="inline-block px-6 py-3 bg-accent text-deep font-semibold text-sm rounded-full hover:shadow-lg hover:shadow-accent/25 hover:-translate-y-0.5 transition-all"
        >
          Discuss this with me
        </Link>
      </div>
    </article>
  );
}
