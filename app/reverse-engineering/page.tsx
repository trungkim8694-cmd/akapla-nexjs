import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ScanLine,
  Package,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import {
  REVERSE_ENGINEERING_PAINS,
  REVERSE_ENGINEERING_STEPS,
  SITE_URL,
} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "リバースエンジニアリング（図面なし・廃業部品の再生）",
  description:
    "図面が残っていない部品や、委託先工場の廃業で調達が止まった部品も現物サンプルから再生可能。3Dスキャン・3Dデータおよび図面作成・金型製作・ベトナム低コスト量産までAKAPLAが一貫対応します。少ロット歓迎。",
  alternates: {
    canonical: `${SITE_URL}/reverse-engineering`,
  },
};

export default function ReverseEngineeringPage() {
  return (
    <>
      <PageHeader
        eyebrow="REVERSE ENGINEERING"
        title="図面が無くても大丈夫。現物サンプルから部品を再生します。"
        description="取引先工場の廃業や図面紛失でお困りの部品を、現物からの3Dスキャン計測・データ化・金型製作を経てベトナムで低コストに再生・量産いたします。少ロットのご相談も歓迎しております。"
        breadcrumbs={[
          { label: "ホーム", href: "/" },
          { label: "リバースエンジニアリング" },
        ]}
      />

      {/* PAIN POINTS */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 mb-2">
              CHALLENGES WE SOLVE
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 jp-keep-phrase">
              このようなお悩みはありませんか？
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {REVERSE_ENGINEERING_PAINS.map((pain, idx) => (
              <div
                key={pain}
                className="bg-amber-50/60 border border-amber-200 rounded-xl p-6 space-y-3"
              >
                <div className="flex items-center gap-2 text-amber-800 font-bold text-xs">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>課題 0{idx + 1}</span>
                </div>
                <p className="text-base font-bold text-slate-900 leading-relaxed">
                  {pain}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-STEP REPRODUCTION WORKFLOW */}
      <section className="py-16 md:py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 mb-2">
              REPRODUCTION FLOW
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
              現物からの再生・量産 4ステップ対応フロー
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              お手元にある現物サンプル1点から、デジタル計測・図面化・金型製作・量産まで一貫してサポートします。
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {REVERSE_ENGINEERING_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs flex flex-col"
              >
                <div className="w-11 h-11 rounded-lg bg-blue-950 text-white font-mono font-black text-base flex items-center justify-center mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRACTICAL DETAILS & SAMPLES */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-900 bg-blue-50 border border-blue-100 px-3 py-1 rounded">
                <ScanLine className="w-3.5 h-3.5" />
                <span>少ロット歓迎・一貫対応</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 jp-keep-phrase">
                樹脂成形品から金属・ダイカスト部品までご相談いただけます
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                AKAPLAは自社の射出成形機（100t〜220t）とグループ会社の真空成形設備に加え、金属加工・プレス・ダイカスト・鋳造・ロストワックス等の幅広いベトナム製造ネットワークを有しています。そのため「どの製法で作られたか分からない部品」でも、現物を確認したうえで最適な製法・材質・量産ルートをご提案できます。
              </p>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-3">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Package className="w-4 h-4 text-red-600" />
                  <span>ご相談時にご用意いただくとスムーズな情報</span>
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  {[
                    "再生したい部品の現物サンプル（お写真のみでの事前相談も可）",
                    "おおまかな想定数量（少ロット試作・保守部品も歓迎）",
                    "使用環境や重視するポイント（耐熱・強度・嵌合相手の有無など）",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-800 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-bold transition-colors"
                >
                  <span>現物再生について相談する</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/flow"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-sm font-bold transition-colors"
                >
                  <span>お取引の流れ・FAQを見る</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-xl overflow-hidden border border-slate-200 shadow-xs bg-white">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="/images/resin-rubber-samples.jpeg"
                    alt="樹脂・ゴム部品の再生・試作例"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="px-4 py-3 text-xs text-slate-600 font-medium">
                  樹脂・ゴムパーツ（発注〜初回試作T1 最短2週間対応実績あり）
                </p>
              </div>
              <div className="rounded-xl overflow-hidden border border-slate-200 shadow-xs bg-white">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src="/images/metal-bracket-sample.jpeg"
                    alt="金属ブラケット・プレス加工品"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="px-4 py-3 text-xs text-slate-600 font-medium">
                  金属加工・プレス・ロストワックス等の部品調達にも対応
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="図面のない部品・廃業による転注でお困りですか？"
        description="まずはお問い合わせフォームより部品の概要をお知らせください。秘密保持契約（NDA）を締結のうえ、現物確認や3Dスキャンの進め方を日本語でご案内いたします。"
      />
    </>
  );
}
