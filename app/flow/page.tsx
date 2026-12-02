import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { HelpCircle, ArrowRight, ShieldCheck } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import JsonLd from "@/components/JsonLd";
import {
  COMPANY_INFO,
  FAQ_ITEMS,
  PROCESS_STEPS,
  SITE_URL,
} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "お取引の流れ・よくあるご質問（FAQ）",
  description:
    "AKAPLAへのベトナム製造委託・試作・工場見学のお取引フロー（7ステップ）とよくあるご質問。図面がない場合のリバースエンジニアリング、少ロット対応、T1試作の目安（最短2週間）、NDA締結について詳しくご案内します。",
  alternates: {
    canonical: `${SITE_URL}/flow`,
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function FlowPage() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <PageHeader
        eyebrow="WORKFLOW & FAQ"
        title="お取引の流れ・よくあるご質問"
        description="初回のお問い合わせから技術審査、お見積り、工場見学・試作（T1）、現地品質管理、納品まで、7つの明快なステップで日本企業様をサポートします。"
        breadcrumbs={[
          { label: "ホーム", href: "/" },
          { label: "お取引の流れ・FAQ" },
        ]}
      />

      {/* DETAILED 7-STEP PROCESS */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 mb-2">
              7-STEP PROCESS
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
              お問い合わせから納品までの7ステップ
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              すべての工程で日本語対応のブリッジエンジニアおよび運営会社{" "}
              <a
                href={COMPANY_INFO.japan.url}
                target="_blank"
                rel="noopener"
                className="text-blue-800 font-bold hover:underline"
              >
                TQC株式会社
              </a>{" "}
              の日本窓口が伴走いたします。
            </p>
          </div>

          <div className="space-y-4">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row gap-5 items-start"
              >
                <div className="flex items-center gap-3 sm:flex-col sm:items-center shrink-0 sm:w-20">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                    STEP
                  </span>
                  <div className="w-12 h-12 rounded-full bg-blue-950 text-white font-black text-lg flex items-center justify-center shadow-xs">
                    0{step.number}
                  </div>
                </div>
                <div className="space-y-2 flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-blue-50 border border-blue-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-blue-900 shrink-0 mt-0.5" />
              <div className="text-sm text-slate-700 leading-relaxed">
                <p className="font-bold text-slate-900">
                  図面のご送付は初回ご連絡後でも問題ありません
                </p>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  まずはフォームより概要をお知らせください。必要に応じて秘密保持契約（NDA）を締結のうえ安全に仕様書・図面をお預かりします。
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-lg bg-blue-950 hover:bg-blue-900 text-white text-xs font-bold whitespace-nowrap transition-colors"
            >
              <span>お問い合わせへ</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section
        id="faq"
        className="py-16 md:py-20 bg-slate-50 border-t border-slate-200"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 mb-2">
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              よくあるご質問
            </h2>
          </div>

          <div className="space-y-4">
            {FAQ_ITEMS.map((faq) => (
              <div
                key={faq.question}
                className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs"
              >
                <h3 className="text-base font-bold text-slate-900 flex items-start gap-2.5 mb-3">
                  <HelpCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <span>{faq.question}</span>
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed pl-7">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
