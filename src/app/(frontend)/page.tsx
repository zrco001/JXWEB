import Link from "next/link";
import { db } from "@/lib/db";
import { getSettings } from "@/lib/settings";
import PostCard from "@/components/blog/PostCard";
import HeroCarousel from "@/components/carousel/HeroCarousel";
import { getServiceIcon } from "@/lib/serviceIcons";

export default async function HomePage() {
  const [settings, recentPosts, homepageLinks, carouselImages, dbServices] = await Promise.all([
    getSettings(),
    db.post.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      take: 3,
    }),
    db.externalLink.findMany({
      where: { active: true, position: "homepage" },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    }),
    db.carouselImage.findMany({
      where: { active: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    }),
    db.service.findMany({
      where: { active: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    }),
  ]);

  const defaultServices = [
    { id: -1, title: "電腦維修", desc: "主機板、顯示卡、電源、散熱等各式硬體維修，快速診斷、當日取件。", iconName: "computer" },
    { id: -2, title: "電腦組裝", desc: "依預算量身打造，從 1 萬入門到 10 萬旗艦，全程技術顧問服務。", iconName: "chip" },
    { id: -3, title: "效能升級", desc: "加裝 SSD、記憶體擴充、散熱升級，讓老機器重獲新生。", iconName: "lightning" },
    { id: -4, title: "系統重灌", desc: "Windows 10/11 安裝設定、驅動更新、軟體最佳化一次搞定。", iconName: "shield" },
  ];
  const services = dbServices.length > 0 ? dbServices : defaultServices;

  const stats = [
    { value: "10+", label: "年維修經驗" },
    { value: "5,000+", label: "維修案例" },
    { value: "98%", label: "客戶滿意度" },
    { value: "1 小時", label: "快速報價" },
  ];

  return (
    <>
      {/* Carousel */}
      {carouselImages.length > 0 && <HeroCarousel images={carouselImages} />}

      {/* Hero Section */}
      {settings.heroVisible && (
        <section className="relative bg-gray-950 tech-grid text-white py-20 md:py-28 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 md:h-96 bg-cyan-500/8 rounded-full blur-3xl pointer-events-none" />
          <div className="container-main text-center relative">
            {settings.heroBadge && (
              <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full px-4 py-1.5 mb-6 text-sm font-medium text-cyan-300">
                <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                {settings.heroBadge}
              </div>
            )}
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-slate-100">
              {settings.heroTitle.includes("\n") ? (
                <>
                  {settings.heroTitle.split("\n")[0]}
                  <span className="block text-cyan-400 mt-1">
                    {settings.heroTitle.split("\n").slice(1).join(" ")}
                  </span>
                </>
              ) : (
                settings.heroTitle
              )}
            </h1>
            <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              {settings.heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://lin.ee/QDyPVYV" target="_blank" rel="noopener noreferrer" className="btn-primary text-base py-3 px-8">
                線上客服
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
              <Link href="/blog" className="btn-outline text-base py-3 px-8">
                查看部落格
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Stats */}
      <section className="bg-gray-900 border-b border-gray-800 py-10">
        <div className="container-main grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-bold text-cyan-400">{s.value}</div>
              <div className="text-sm text-slate-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="py-16 md:py-20 bg-gray-950 tech-grid">
        <div className="container-main">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-100 mb-3">我們的服務</h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              提供全方位電腦服務，從維修到新機組裝，專業技師為您服務
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <div key={s.id} className="card p-6 text-center group">
                <div className="w-16 h-16 bg-cyan-500/10 border border-cyan-500/20 rounded-xl flex items-center justify-center mx-auto mb-4 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-gray-950 group-hover:border-transparent transition-colors duration-200">
                  {getServiceIcon(s.iconName)}
                </div>
                <h3 className="text-lg font-bold text-slate-100 mb-2">{s.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* External Links (homepage position) */}
      {homepageLinks.length > 0 && (
        <section className="py-12 bg-gray-900 border-b border-gray-800">
          <div className="container-main">
            <h2 className="text-2xl font-bold text-slate-100 mb-2 text-center">相關服務</h2>
            <p className="text-slate-500 text-center mb-8 text-sm">點擊前往我們合作的外部平台</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {homepageLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target={link.openNewTab ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-5 rounded-xl border border-gray-700 bg-gray-800 hover:bg-gray-700 hover:border-orange-500/40 transition-colors group"
                >
                  <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-orange-400 transition-colors">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-slate-100 flex items-center gap-1">
                      {link.label}
                      <svg className="w-3.5 h-3.5 text-slate-500 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </div>
                    {link.description && (
                      <p className="text-sm text-slate-500 mt-0.5 truncate">{link.description}</p>
                    )}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recent Posts */}
      {recentPosts.length > 0 && (
        <section className="py-16 md:py-20 bg-gray-950">
          <div className="container-main">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-3xl font-bold text-slate-100 mb-1">最新文章</h2>
                <p className="text-slate-500">電腦知識、菜單推薦、維修教學</p>
              </div>
              <Link href="/blog" className="btn-outline text-sm py-2">
                查看全部
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recentPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 bg-gray-900 border-t border-gray-800 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-xl h-48 bg-cyan-500/6 rounded-full blur-3xl pointer-events-none" />
        <div className="container-main text-center relative">
          <h2 className="text-3xl font-bold text-slate-100 mb-4">電腦出問題了嗎？</h2>
          <p className="text-slate-400 mb-8 text-lg">
            免費線上諮詢，讓我們幫您快速解決問題
          </p>
          <a href="https://lin.ee/QDyPVYV" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 btn-primary px-8 py-3">
            線上客服
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </section>
    </>
  );
}
