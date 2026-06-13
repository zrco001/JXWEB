import type { Metadata } from "next";
import { db } from "@/lib/db";
import PostCard from "@/components/blog/PostCard";

export const metadata: Metadata = {
  title: "部落格",
  description: "電腦菜單推薦、維修教學、系統優化等電腦知識文章",
};

const CATEGORIES = ["全部", "電腦菜單", "維修教學", "系統優化", "一般"];

interface Props {
  searchParams: Promise<{ category?: string; page?: string }>;
}

export default async function BlogPage({ searchParams }: Props) {
  const params = await searchParams;
  const category = params.category && params.category !== "全部" ? params.category : undefined;
  const page = Math.max(1, parseInt(params.page ?? "1", 10));
  const perPage = 9;

  const [posts, total] = await Promise.all([
    db.post.findMany({
      where: { published: true, ...(category ? { category } : {}) },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * perPage,
      take: perPage,
    }),
    db.post.count({
      where: { published: true, ...(category ? { category } : {}) },
    }),
  ]);

  const totalPages = Math.ceil(total / perPage);
  const activeCategory = params.category ?? "全部";

  return (
    <>
      <section className="relative bg-gray-950 tech-grid text-white py-16 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-40 bg-cyan-500/6 rounded-full blur-3xl pointer-events-none" />
        <div className="container-main text-center relative">
          <h1 className="text-4xl font-bold mb-3 text-slate-100">部落格</h1>
          <p className="text-slate-400 text-lg">電腦菜單推薦・維修教學・系統優化</p>
        </div>
      </section>

      <section className="py-10 md:py-14 bg-gray-950">
        <div className="container-main">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            {CATEGORIES.map((cat) => (
              <a
                key={cat}
                href={`/blog?category=${encodeURIComponent(cat)}`}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? "bg-cyan-500 text-gray-950"
                    : "bg-gray-800 text-slate-400 hover:bg-gray-700 hover:text-slate-200"
                }`}
              >
                {cat}
              </a>
            ))}
          </div>

          {posts.length === 0 ? (
            <div className="text-center py-20 text-slate-500">
              <div className="text-5xl mb-4">📭</div>
              <p>此分類目前沒有文章</p>
            </div>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-12 flex justify-center gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <a
                      key={p}
                      href={`/blog?category=${encodeURIComponent(activeCategory)}&page=${p}`}
                      className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                        p === page
                          ? "bg-cyan-500 text-gray-950"
                          : "bg-gray-800 text-slate-400 hover:bg-gray-700 hover:text-slate-200"
                      }`}
                    >
                      {p}
                    </a>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
