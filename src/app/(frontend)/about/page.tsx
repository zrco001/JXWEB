import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "關於我們",
  description: "了解 JX電腦的故事、服務理念與專業技術團隊。",
};

export default function AboutPage() {
  const milestones = [
    { year: "2013", event: "JX電腦創立，開始提供電腦維修服務" },
    { year: "2015", event: "擴展電腦組裝業務，服務超過 1000 名客戶" },
    { year: "2018", event: "取得微軟認證合作夥伴資格" },
    { year: "2020", event: "推出線上諮詢服務，服務範圍擴及全台" },
    { year: "2022", event: "累積維修案例突破 5000 台" },
    { year: "2024", event: "持續精進技術，導入 AI 輔助診斷系統" },
  ];

  const values = [
    {
      title: "專業技術",
      desc: "持續學習最新技術，確保每一次維修都達到最高水準。",
      icon: "🔧",
    },
    {
      title: "透明報價",
      desc: "事前完整評估，絕無隱藏費用，讓您安心交機。",
      icon: "💰",
    },
    {
      title: "快速服務",
      desc: "多數維修案例可當日完成，讓您的生活不受影響。",
      icon: "⚡",
    },
    {
      title: "售後保固",
      desc: "維修完成後提供三個月保固，讓您使用更安心。",
      icon: "🛡️",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gray-950 tech-grid text-white py-16 md:py-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-40 bg-cyan-500/6 rounded-full blur-3xl pointer-events-none" />
        <div className="container-main text-center relative">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-slate-100">關於 JX電腦</h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            十年以上專業經驗，守護每一台電腦的健康
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-20 bg-gray-950">
        <div className="container-main">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-100 mb-6">我們的故事</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>
                  JX電腦成立於 2013 年，從一間小小的維修工作室起家，
                  憑著對電腦技術的熱情與對客戶的用心，
                  逐漸成長為高雄在地最受信賴的電腦服務店。
                </p>
                <p>
                  我們相信每台電腦背後都有一個使用者的需求與故事，
                  無論是工作文件、珍貴照片、還是遊戲存檔，
                  我們都全力以赴，讓您的資料與設備得到最好的照顧。
                </p>
                <p>
                  超過十年的維修經驗，服務超過 5000 名顧客，
                  這是我們最引以為傲的成績。
                </p>
              </div>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
              <div className="grid grid-cols-2 gap-6 text-center">
                {[
                  { n: "10+", t: "年服務經驗" },
                  { n: "5000+", t: "維修案例" },
                  { n: "98%", t: "客戶好評率" },
                  { n: "3", t: "個月保固" },
                ].map((item) => (
                  <div key={item.t} className="bg-gray-800 border border-gray-700 rounded-xl p-4">
                    <div className="text-3xl font-bold text-cyan-400">{item.n}</div>
                    <div className="text-sm text-slate-500 mt-1">{item.t}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-900 border-y border-gray-800">
        <div className="container-main">
          <h2 className="text-3xl font-bold text-slate-100 mb-10 text-center">我們的核心價值</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="card p-6 text-center">
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-bold text-lg text-slate-100 mb-2">{v.title}</h3>
                <p className="text-slate-500 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-20 bg-gray-950">
        <div className="container-main max-w-2xl">
          <h2 className="text-3xl font-bold text-slate-100 mb-10 text-center">發展歷程</h2>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-cyan-500/20" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <div key={i} className="flex gap-6 relative">
                  <div className="w-16 shrink-0 flex items-start justify-center pt-1">
                    <div className="w-4 h-4 rounded-full bg-cyan-500 ring-4 ring-cyan-500/20 z-10" style={{ boxShadow: "0 0 10px rgba(34,211,238,0.4)" }} />
                  </div>
                  <div className="flex-1 pb-2">
                    <span className="text-cyan-400 font-bold text-sm">{m.year}</span>
                    <p className="text-slate-400 mt-1">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
