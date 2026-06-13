"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import type { ExternalLink, SiteSetting } from "@prisma/client";

const navLinks = [
  { href: "/", label: "首頁" },
  { href: "/blog", label: "部落格" },
  { href: "/about", label: "關於我們" },
  { href: "/contact", label: "聯絡我們" },
];

interface Props {
  settings: Pick<SiteSetting, "siteName" | "siteSlogan" | "logoText" | "logoImageUrl">;
  externalLinks?: ExternalLink[];
}

function LogoMark({ logoText, logoImageUrl }: { logoText: string; logoImageUrl: string | null }) {
  if (logoImageUrl) {
    return (
      <div className="w-9 h-9 rounded-lg overflow-hidden border border-gray-700 shrink-0">
        <Image src={logoImageUrl} alt="logo" width={36} height={36} className="w-full h-full object-cover" unoptimized />
      </div>
    );
  }
  return (
    <div className="w-9 h-9 bg-cyan-500 rounded-lg flex items-center justify-center shrink-0" style={{ boxShadow: "0 0 12px rgba(34,211,238,0.4)" }}>
      <span className="text-gray-950 font-bold text-sm leading-none">{logoText || "JX"}</span>
    </div>
  );
}

export default function Header({ settings, externalLinks = [] }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-gray-950/90 backdrop-blur-md border-b border-gray-800">
      <div className="container-main flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 min-w-0">
          <LogoMark logoText={settings.logoText} logoImageUrl={settings.logoImageUrl} />
          <span className="text-xl font-bold text-slate-100 truncate">
            {settings.siteName}
            {settings.siteSlogan && (
              <span className="text-cyan-400 ml-1 text-sm font-medium hidden sm:inline">
                {settings.siteSlogan}
              </span>
            )}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 shrink-0">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-2 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/10 font-medium transition-colors"
            >
              {link.label}
            </Link>
          ))}

          {externalLinks.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target={link.openNewTab ? "_blank" : "_self"}
              rel="noopener noreferrer"
              className="flex items-center gap-1 px-4 py-2 rounded-lg text-orange-400 hover:text-orange-300 hover:bg-orange-500/10 font-medium transition-colors"
            >
              {link.label}
              <svg className="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          ))}

          <a href="https://lin.ee/QDyPVYV" target="_blank" rel="noopener noreferrer" className="btn-primary ml-2 text-sm py-2">
            線上客服
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-gray-800 text-slate-400 shrink-0"
          onClick={() => setOpen(!open)}
          aria-label="選單"
        >
          {open ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Nav */}
      {open && (
        <div className="md:hidden border-t border-gray-800 bg-gray-950 px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block px-4 py-2.5 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/10 font-medium"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          {externalLinks.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target={link.openNewTab ? "_blank" : "_self"}
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-orange-400 hover:bg-orange-500/10 font-medium"
              onClick={() => setOpen(false)}
            >
              {link.label}
              <svg className="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          ))}

          <a
            href="https://lin.ee/QDyPVYV"
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-2 btn-primary justify-center text-sm"
            onClick={() => setOpen(false)}
          >
            線上客服
          </a>
        </div>
      )}
    </header>
  );
}
