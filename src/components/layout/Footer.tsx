import Link from "next/link";
import Image from "next/image";
import type { ExternalLink, SiteSetting } from "@prisma/client";

interface Props {
  settings: Pick<SiteSetting, "siteName" | "logoText" | "logoImageUrl" | "phone" | "address" | "email" | "businessHours" | "footerDesc">;
  externalLinks?: ExternalLink[];
}

export default function Footer({ settings, externalLinks = [] }: Props) {
  return (
    <footer className="bg-gray-950 border-t border-gray-800 text-slate-400">
      <div className="container-main py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              {settings.logoImageUrl ? (
                <div className="w-8 h-8 rounded-lg overflow-hidden border border-gray-700">
                  <Image src={settings.logoImageUrl} alt="logo" width={32} height={32} className="w-full h-full object-cover" unoptimized />
                </div>
              ) : (
                <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center shrink-0" style={{ boxShadow: "0 0 10px rgba(34,211,238,0.3)" }}>
                  <span className="text-gray-950 font-bold text-sm leading-none">{settings.logoText || "JX"}</span>
                </div>
              )}
              <span className="text-slate-100 font-bold text-lg">{settings.siteName}</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-500">{settings.footerDesc}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-slate-100 font-semibold mb-4">快速連結</h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/", label: "首頁" },
                { href: "/blog", label: "部落格" },
                { href: "/about", label: "關於我們" },
                { href: "/contact", label: "聯絡我們" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-cyan-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              {externalLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.url}
                    target={link.openNewTab ? "_blank" : "_self"}
                    rel="noopener noreferrer"
                    className="text-orange-400/70 hover:text-orange-400 transition-colors flex items-center gap-1"
                  >
                    {link.label}
                    <svg className="w-3 h-3 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-slate-100 font-semibold mb-4">聯絡資訊</h3>
            <ul className="space-y-3 text-sm">
              {settings.address && (
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 mt-0.5 shrink-0 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>{settings.address}</span>
                </li>
              )}
              {settings.phone && (
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 shrink-0 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>{settings.phone}</span>
                </li>
              )}
              {settings.email && (
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 shrink-0 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>{settings.email}</span>
                </li>
              )}
              {settings.businessHours && (
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 shrink-0 text-cyan-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div className="space-y-0.5">
                    {settings.businessHours.split("\n").map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </div>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-800 text-center text-xs text-slate-600">
          © {new Date().getFullYear()} {settings.siteName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
