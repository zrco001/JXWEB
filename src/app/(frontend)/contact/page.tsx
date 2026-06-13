import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = {
  title: "聯絡我們",
  description: "歡迎聯絡，提供免費線上諮詢，讓我們為您解決電腦問題。",
};

export default async function ContactPage() {
  const s = await getSettings();

  const infos = [
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: "地址",
      content: s.address,
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      title: "電話",
      content: s.phone,
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: "Email",
      content: s.email,
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "營業時間",
      content: s.businessHours,
    },
  ].filter((i) => i.content);

  return (
    <>
      <section className="relative bg-gray-950 tech-grid text-white py-16 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-xl h-32 bg-cyan-500/6 rounded-full blur-3xl pointer-events-none" />
        <div className="container-main text-center">
          <h1 className="text-4xl font-bold mb-4 text-slate-100">聯絡我們</h1>
          <p className="text-slate-400 text-lg">免費線上諮詢，我們將盡快回覆您</p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-gray-950">
        <div className="container-main">
          <div className="grid md:grid-cols-3 gap-10">
            {/* Info */}
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-slate-100">聯絡資訊</h2>
              {infos.map((item) => (
                <div key={item.title} className="flex gap-3">
                  <div className="w-10 h-10 bg-cyan-500/10 border border-cyan-500/20 rounded-lg flex items-center justify-center text-cyan-400 shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-medium">{item.title}</div>
                    {item.title === "營業時間" ? (
                      <div className="space-y-0.5">
                        {item.content.split("\n").map((line, i) => (
                          <div key={i} className="text-sm font-medium text-slate-200">{line}</div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-slate-200 font-medium">{item.content}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Form */}
            <div className="md:col-span-2">
              <h2 className="text-xl font-bold text-slate-100 mb-6">傳送訊息</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
