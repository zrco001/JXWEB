import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { db } from "@/lib/db";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await db.post.findUnique({ where: { slug, published: true } });
  if (!post) return { title: "文章不存在" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await db.post.findUnique({ where: { slug, published: true } });
  if (!post) notFound();

  // increment view count (fire and forget)
  db.post.update({ where: { id: post.id }, data: { viewCount: { increment: 1 } } }).catch(() => {});

  const relatedPosts = await db.post.findMany({
    where: { published: true, category: post.category, NOT: { id: post.id } },
    orderBy: { createdAt: "desc" },
    take: 3,
  });

  const date = new Date(post.createdAt).toLocaleDateString("zh-TW", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className="py-10 md:py-14 bg-gray-950 min-h-screen">
      <div className="container-main max-w-3xl">
        {/* Breadcrumb */}
        <nav className="text-sm text-slate-500 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-cyan-400 transition-colors">首頁</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-cyan-400 transition-colors">部落格</Link>
          <span>/</span>
          <span className="text-slate-400 line-clamp-1">{post.title}</span>
        </nav>

        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center flex-wrap gap-2 mb-4">
            <Link
              href={`/blog?category=${encodeURIComponent(post.category)}`}
              className="badge bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 transition-colors"
            >
              {post.category}
            </Link>
            <span className="text-sm text-slate-500">{date}</span>
            <span className="text-sm text-slate-500">·</span>
            <span className="text-sm text-slate-500">{post.viewCount} 次瀏覽</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-100 leading-snug mb-4">
            {post.title}
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed">{post.excerpt}</p>
        </header>

        {/* Cover Image Placeholder */}
        <div className="bg-gradient-to-br from-gray-800 to-cyan-950/60 rounded-2xl h-48 flex items-center justify-center mb-10 relative overflow-hidden border border-gray-800">
          <div className="absolute inset-0 tech-grid opacity-40" />
          <span className="text-6xl opacity-30 relative">💻</span>
        </div>

        {/* Content */}
        <div className="prose-blog">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {post.content}
          </ReactMarkdown>
        </div>

        {/* Share / Back */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex items-center justify-between flex-wrap gap-3">
          <Link href="/blog" className="btn-outline text-sm py-2">
            ← 返回部落格
          </Link>
          <Link href="/contact" className="btn-primary text-sm py-2">
            有問題？聯絡我們
          </Link>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="mt-14">
            <h2 className="text-xl font-bold text-slate-100 mb-6">相關文章</h2>
            <div className="space-y-4">
              {relatedPosts.map((p) => (
                <Link
                  key={p.id}
                  href={`/blog/${p.slug}`}
                  className="flex gap-4 p-4 rounded-xl border border-gray-800 hover:border-cyan-500/30 hover:bg-cyan-500/5 transition-colors"
                >
                  <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-lg w-16 h-16 flex items-center justify-center shrink-0 border border-gray-700">
                    <span className="text-2xl opacity-50">💻</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-slate-100 text-sm line-clamp-2 mb-1">
                      {p.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-1">{p.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
