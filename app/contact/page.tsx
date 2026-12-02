import React from "react";
import type { Metadata } from "next";
import { Phone, Mail, ShieldCheck, FileText, Building2 } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import { COMPANY_INFO, SITE_URL } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "お問い合わせ・ご相談窓口",
  description:
    "AKAPLA（TQC株式会社運営）へのお問い合わせ。ベトナムでのプラスチック射出成形・真空成形・図面なしリバースエンジニアリング・金属加工調達・工場見学のご相談を日本語で承ります。NDA締結にも対応。",
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="CONTACT US"
        title="お問い合わせ・ご相談"
        description="プラスチック射出成形・真空成形・図面なしのリバースエンジニアリング・金属加工調達・工場見学など、少ロットのご相談からお気軽にお問い合わせください。"
        breadcrumbs={[
          { label: "ホーム", href: "/" },
          { label: "お問い合わせ" },
        ]}
      />

      <section className="py-16 md:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Main Inquiry Form */}
            <div className="lg:col-span-8">
              <ContactForm />
            </div>

            {/* Right Trust & Direct Contact Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4">
                <div className="flex items-center gap-2 text-blue-950 font-bold text-sm">
                  <ShieldCheck className="w-5 h-5 text-red-600 shrink-0" />
                  <span>図面共有・秘密保持契約（NDA）について</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  初回のお問い合わせ段階で図面をお送りいただく必要はありません。ご要望を確認後、必要に応じて秘密保持契約（NDA）を締結したうえで、メール等にて安全に図面・仕様書や現物サンプルをお預かりいたします。
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-5">
                <h2 className="text-base font-extrabold text-slate-900 border-b border-slate-100 pb-3">
                  お電話・メールでの直接連絡
                </h2>

                <div className="space-y-2 text-sm">
                  <p className="text-xs font-bold text-blue-900 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>日本窓口（TQC株式会社）</span>
                  </p>
                  <p className="text-xs text-slate-600">
                    {COMPANY_INFO.japan.addressJa}
                  </p>
                  <a
                    href={`tel:${COMPANY_INFO.japan.phoneHref}`}
                    className="inline-flex items-center gap-2 font-bold text-slate-900 hover:text-red-600 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-red-600" />
                    <span>{COMPANY_INFO.japan.phoneDisplay}</span>
                  </a>
                  <p className="text-xs text-slate-500">
                    FAX：{COMPANY_INFO.japan.faxDisplay}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-2 text-sm">
                  <p className="text-xs font-bold text-blue-900">
                    ベトナム工場直通（日本語対応）
                  </p>
                  <a
                    href={`tel:${COMPANY_INFO.vietnam.phoneHref}`}
                    className="inline-flex items-center gap-2 font-bold text-slate-900 hover:text-red-600 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-red-600 shrink-0" />
                    <span>{COMPANY_INFO.vietnam.phoneDisplay}</span>
                  </a>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-2 text-sm">
                  <p className="text-xs font-bold text-blue-900">
                    メール窓口
                  </p>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="inline-flex items-center gap-2 font-bold text-blue-800 hover:underline"
                  >
                    <Mail className="w-4 h-4 text-red-600" />
                    <span>{COMPANY_INFO.email}</span>
                  </a>
                </div>
              </div>

              <div className="bg-blue-950 text-white rounded-2xl p-6 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-red-400">
                  COMPANY PROFILE
                </p>
                <p className="text-sm font-bold leading-snug">
                  社内検討用の会社案内PDF（設備表・工場写真入り）
                </p>
                <a
                  href="/company-profile.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-lg bg-white text-blue-950 hover:bg-slate-100 font-bold text-xs transition-colors"
                >
                  <FileText className="w-4 h-4 text-red-600" />
                  <span>会社案内PDFをダウンロード</span>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
