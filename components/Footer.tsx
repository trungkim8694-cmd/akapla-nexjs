import React from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  FileText,
  ShieldCheck,
} from "lucide-react";
import { COMPANY_INFO, NAV_LINKS } from "@/lib/site-data";

export default function Footer() {
  const currentYear = Math.max(2026, new Date().getFullYear());

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          {/* Col 1: Vietnam Factory HQ */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl font-black tracking-tight text-white">
                AKAPLA
              </span>
              <span className="w-1 h-5 bg-red-600 rounded-xs" aria-hidden="true" />
              <span className="text-xs font-semibold text-slate-400">
                日越B2B製造パートナー
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              日本の品質基準とベトナムの機動的な製造インフラを結び、プラスチック射出成形・真空成形・リバースエンジニアリングから金属加工調達まで一貫支援します。
            </p>

            <div className="pt-2 space-y-2 text-xs text-slate-300">
              <p className="font-bold text-white uppercase tracking-wider">
                ベトナム工場・現地法人
              </p>
              <p className="font-semibold text-slate-200">
                {COMPANY_INFO.vietnam.legalName}（{COMPANY_INFO.vietnam.localName}）
              </p>
              <p className="flex items-start gap-2 text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                <span>
                  {COMPANY_INFO.vietnam.addressLocal}
                  <br />
                  （{COMPANY_INFO.vietnam.addressJa}）
                </span>
              </p>
              <p className="text-slate-400">
                企業コード（MSDN）：{COMPANY_INFO.vietnam.taxId}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-red-400 shrink-0" />
                <a
                  href={`tel:${COMPANY_INFO.vietnam.phoneHref}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.vietnam.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-red-400 shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-blue-300 hover:text-white transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </p>
            </div>
          </div>

          {/* Col 2: Japan HQ / Operating Company (TQC) */}
          <div className="lg:col-span-3 space-y-3 text-xs">
            <h3 className="text-sm font-bold text-white tracking-wider border-b border-slate-800 pb-2">
              日本窓口・運営会社
            </h3>
            <p className="font-bold text-slate-100 text-sm">
              {COMPANY_INFO.japan.legalName}（{COMPANY_INFO.japan.enName}）
            </p>
            <p className="text-slate-400 leading-relaxed">
              {COMPANY_INFO.japan.addressJa}
            </p>
            <div className="space-y-1.5 text-slate-400">
              <p>法人番号：{COMPANY_INFO.japan.corporateNumber}</p>
              <p>代表取締役：{COMPANY_INFO.japan.director}</p>
              <p>
                TEL：
                <a
                  href={`tel:${COMPANY_INFO.japan.phoneHref}`}
                  className="text-slate-200 hover:text-white transition-colors"
                >
                  {COMPANY_INFO.japan.phoneDisplay}
                </a>
              </p>
              <p>FAX：{COMPANY_INFO.japan.faxDisplay}</p>
              <p>
                Email：
                <a
                  href={`mailto:${COMPANY_INFO.japan.email}`}
                  className="text-blue-300 hover:text-white transition-colors"
                >
                  {COMPANY_INFO.japan.email}
                </a>
              </p>
            </div>
            <div className="pt-2">
              <a
                href={COMPANY_INFO.japan.url}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1.5 text-blue-300 hover:text-white font-semibold transition-colors"
              >
                <span>TQC株式会社 公式サイト</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Col 3: Site Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-bold text-white tracking-wider border-b border-slate-800 pb-2">
              サイトマップ
            </h3>
            <ul className="space-y-2.5 text-xs">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  お問い合わせ
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  プライバシーポリシー・NDA
                </Link>
              </li>
              <li className="pt-1">
                <a
                  href="/company-profile.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-red-400 hover:text-red-300 font-medium transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>会社案内PDF</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: TQC Group Ecosystem (Dofollow Links) */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-white tracking-wider border-b border-slate-800 pb-2">
              TQCグループ関連サービス
            </h3>
            <ul className="space-y-3.5 text-xs">
              {COMPANY_INFO.ecosystem.map((item) => (
                <li key={item.url} className="space-y-1">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1.5 text-blue-300 hover:text-white font-semibold transition-colors"
                  >
                    <span>{item.anchor}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                  <p className="text-slate-400 leading-relaxed">
                    {item.subtitle}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-slate-500 shrink-0" />
            <span>
              AKAPLAはTQC株式会社（法人番号：{COMPANY_INFO.japan.corporateNumber}）が運営する日越B2B製造パートナーです。
            </span>
          </div>
          <p className="whitespace-nowrap">
            &copy; 2017 - {currentYear} AKAPLA / TQC株式会社. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
