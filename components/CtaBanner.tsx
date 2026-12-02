import React from "react";
import Link from "next/link";
import { ArrowRight, FileText, Phone } from "lucide-react";
import { COMPANY_INFO } from "@/lib/site-data";

interface CtaBannerProps {
  title?: string;
  description?: string;
}

export default function CtaBanner({
  title = "ベトナムでの製造委託・部品再生についてお気軽にご相談ください",
  description = "プラスチック射出成形・真空成形・図面なしのリバースエンジニアリングから金属加工調達まで、少ロットでも日本語で丁寧に対応いたします。",
}: CtaBannerProps) {
  return (
    <section className="bg-blue-950 text-white border-t border-blue-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-400">
              CONTACT &amp; CONSULTATION
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold leading-snug jp-keep-phrase">
              {title}
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              {description}
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-xs sm:text-sm text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-red-400 shrink-0" />
                東京窓口：{COMPANY_INFO.japan.phoneDisplay}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-red-400 shrink-0" />
                ベトナム直通：{COMPANY_INFO.vietnam.phoneDisplay}
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-md transition-colors"
            >
              <span>お問い合わせフォームへ</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="/company-profile.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/25 text-white font-semibold text-sm transition-colors"
            >
              <FileText className="w-4 h-4 text-red-300" />
              <span>会社案内PDFをダウンロード</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
