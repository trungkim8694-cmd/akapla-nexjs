"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Phone,
  Mail,
  FileText,
  Building2,
  ArrowRight,
} from "lucide-react";
import { COMPANY_INFO, NAV_LINKS } from "@/lib/site-data";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top Corporate Trust Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center flex-wrap gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5 text-slate-100 font-medium">
              <Building2 className="w-3.5 h-3.5 text-red-400 shrink-0" />
              <span>日越B2B製造パートナー｜運営：TQC株式会社</span>
            </span>
            <a
              href={`tel:${COMPANY_INFO.japan.phoneHref}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-slate-400" />
              <span>東京窓口：{COMPANY_INFO.japan.phoneDisplay}</span>
            </a>
            <a
              href={`tel:${COMPANY_INFO.vietnam.phoneHref}`}
              className="hidden lg:inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-slate-400" />
              <span>ベトナム直通：{COMPANY_INFO.vietnam.phoneDisplay}</span>
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="hidden md:inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-slate-400" />
              <span>{COMPANY_INFO.email}</span>
            </a>
            <a
              href="/company-profile.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-slate-200 hover:text-white font-medium transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-red-400" />
              <span>会社案内PDF</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-[72px]">
          <Link
            href="/"
            className="flex items-center gap-3 group shrink-0"
            aria-label="AKAPLA トップページ"
          >
            <span className="text-2xl font-black tracking-tight text-blue-950 group-hover:text-blue-800 transition-colors">
              AKAPLA
            </span>
            <span className="w-1 h-6 bg-red-600 rounded-xs" aria-hidden="true" />
            <span className="hidden sm:flex flex-col leading-tight">
              <span className="text-[11px] font-bold text-slate-700 tracking-wide">
                ベトナム製造パートナー
              </span>
              <span className="text-[10px] text-slate-500">
                日本品質 × ベトナム製造力
              </span>
            </span>
          </Link>

          {/* Desktop Links */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="メインナビゲーション"
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                    active
                      ? "text-blue-900 bg-blue-50 font-bold"
                      : "text-slate-700 hover:text-blue-900 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-sm font-bold px-5 py-2.5 rounded-md shadow-xs transition-colors whitespace-nowrap"
            >
              <span>お問い合わせ</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center p-2 rounded-md text-slate-700 hover:text-blue-900 hover:bg-slate-100 transition-colors"
              aria-expanded={mobileOpen}
              aria-label="メニューを開く"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white shadow-lg">
          <nav
            className="max-w-7xl mx-auto px-4 py-4 space-y-1"
            aria-label="モバイルナビゲーション"
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? "bg-blue-50 text-blue-900 font-bold"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-3 mt-3 border-t border-slate-100 space-y-2.5">
              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 w-full bg-red-600 hover:bg-red-700 text-white font-bold text-sm py-3 rounded-lg transition-colors"
              >
                <span>お問い合わせ・ご相談</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="/company-profile.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full border border-slate-300 text-slate-700 font-semibold text-sm py-2.5 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <FileText className="w-4 h-4 text-red-600" />
                <span>会社案内PDFをダウンロード</span>
              </a>
              <div className="pt-2 text-xs text-slate-500 space-y-1 px-1">
                <p>東京窓口：{COMPANY_INFO.japan.phoneDisplay}</p>
                <p>ベトナム直通：{COMPANY_INFO.vietnam.phoneDisplay}</p>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
