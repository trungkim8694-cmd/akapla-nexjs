import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  FileText,
  CheckCircle2,
  Factory,
  Layers,
  ScanLine,
  ShieldCheck,
  Recycle,
  ExternalLink,
  Building2,
} from "lucide-react";
import CtaBanner from "@/components/CtaBanner";
import JsonLd from "@/components/JsonLd";
import {
  COMPANY_INFO,
  CORE_ADVANTAGES,
  PROCESS_STEPS,
  SITE_URL,
} from "@/lib/site-data";

export const metadata: Metadata = {
  title:
    "AKAPLA｜ベトナム製造パートナー・プラスチック射出成形・リバースエンジニアリング",
  description:
    "日本品質の技術を、ベトナムの製造力で。AKAPLA（TQC株式会社運営）は、ベトナム自社工場の射出成形・真空成形（プラトレー）・図面なし部品再生（リバースエンジニアリング）・100社超の提携工場網で日本企業の調達課題を解決します。",
  alternates: {
    canonical: SITE_URL,
  },
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "日越B2B製造委託・プラスチック成形・リバースエンジニアリング支援",
  provider: {
    "@id": `${SITE_URL}/#organization`,
  },
  areaServed: [
    { "@type": "Country", name: "Japan" },
    { "@type": "Country", name: "Vietnam" },
  ],
  serviceType: [
    "プラスチック射出成形",
    "真空成形（プラスチックトレー）",
    "リバースエンジニアリング（3Dスキャン・図面作成）",
    "日越B2Bサプライチェーン・金属加工調達",
  ],
  url: SITE_URL,
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={serviceJsonLd} />

      {/* HERO SECTION */}
      <section className="relative bg-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/injection-machine-1.jpeg"
            alt="AKAPLAベトナム自社工場 射出成形機ライン"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/82 via-slate-950/52 to-slate-950/18" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/25" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded bg-red-600 text-white text-xs font-bold tracking-widest mb-6 shadow-sm">
              <span>ベトナム製造パートナー｜TQC株式会社 運営</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.2] mb-6 jp-keep-phrase drop-shadow-md">
              <span className="block">日本品質の技術を、</span>
              <span className="text-red-400">ベトナムの製造力で。</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-100 leading-relaxed mb-10 max-w-xl drop-shadow-xs">
              AKAPLAは、ベトナム自社工場でのプラスチック射出成形・グループ会社の真空成形（プラトレー）・図面なしからのリバースエンジニアリングに加え、100社以上のパートナー工場網と日本語対応ブリッジエンジニアにより、日本水準のQCDを実現するB2B製造パートナーです。
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-sm sm:text-base shadow-lg transition-colors"
              >
                <span>無料でお問い合わせ・ご相談</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="/company-profile.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-lg bg-slate-950/55 hover:bg-slate-950/75 border border-white/40 text-white font-semibold text-sm sm:text-base backdrop-blur-sm transition-colors"
              >
                <FileText className="w-4 h-4 text-red-400 shrink-0" />
                <span>会社案内PDF（2026年3月版）</span>
              </a>
            </div>
          </div>
        </div>

        {/* Key Verified Facts Strip */}
        <div className="relative z-10 border-t border-white/10 bg-slate-950/70 backdrop-blur-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <p className="text-2xl sm:text-3xl font-black text-white">
                  自社4台＋連携4台
                </p>
                <p className="text-xs text-slate-300 mt-1">
                  射出成形機（100t〜220t）・グループ真空成形機
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-white">
                  最短2週間
                </p>
                <p className="text-xs text-slate-300 mt-1">
                  樹脂・ゴムパーツ関係 発注〜初回試作（T1）実績
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-white">
                  100社以上
                </p>
                <p className="text-xs text-slate-300 mt-1">
                  日系・外資系含むベトナム製造パートナー網
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-white">
                  全スタッフ日本経験
                </p>
                <p className="text-xs text-slate-300 mt-1">
                  日系企業勤務または日本留学・就労経験者で対応
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 CORE SERVICES HUB */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 mb-2">
                SERVICES &amp; CAPABILITIES
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 jp-keep-phrase">
                自社設備と広大な工場網で応える4つの柱
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-900 hover:text-red-600 transition-colors"
            >
              <span>事業内容の詳細を見る</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="group bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-blue-300 hover:shadow-md transition-all flex flex-col">
              <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                <img
                  src="/images/injection-machine-1.jpeg"
                  alt="AKAPLA自社保有 射出成形機"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-800 bg-blue-50 px-2.5 py-0.5 rounded w-fit mb-3">
                  <Factory className="w-3 h-3" /> 自社工場設備
                </span>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  プラスチック射出成形・金型
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">
                  日本製鋼所製（100t・220t）および震徳塑料製（120t・150t）の計4台を自社保有。少ロット試作から量産まで一貫対応します。
                </p>
                <Link
                  href="/equipment"
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-900 hover:text-red-600"
                >
                  <span>保有設備一覧を見る</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-blue-300 hover:shadow-md transition-all flex flex-col">
              <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                <img
                  src="/images/vacuum-forming-machine.jpeg"
                  alt="グループ会社 真空成形機設備"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded w-fit mb-3">
                  <Recycle className="w-3 h-3" /> グループ設備・循環生産
                </span>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  真空成形（プラトレー）・再生材
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">
                  グループ会社（Tuan Quynh Plastic）の真空成形機4台・断裁機4台でPET・PS・PP・PVCトレーを製造。端材リペレット等の再生材にも対応。
                </p>
                <Link
                  href="/services#recycling"
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-900 hover:text-red-600"
                >
                  <span>真空成形・再生材を見る</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Card 3 */}
            <div className="group bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-blue-300 hover:shadow-md transition-all flex flex-col">
              <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                <img
                  src="/images/resin-rubber-samples.jpeg"
                  alt="樹脂・ゴム部品サンプル"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-red-700 bg-red-50 px-2.5 py-0.5 rounded w-fit mb-3">
                  <ScanLine className="w-3 h-3" /> 図面なしOK
                </span>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  リバースエンジニアリング
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">
                  委託先工場の廃業や図面紛失でお困りの部品も、現物サンプルの3Dスキャンから図面化・金型製作・ベトナム量産まで再生します。
                </p>
                <Link
                  href="/reverse-engineering"
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-900 hover:text-red-600"
                >
                  <span>部品再生フローを見る</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Card 4 */}
            <div className="group bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-blue-300 hover:shadow-md transition-all flex flex-col">
              <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                <img
                  src="/images/metal-bracket-sample.jpeg"
                  alt="金属加工・プレス部品サンプル"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded w-fit mb-3">
                  <Layers className="w-3 h-3" /> 100社超の提携網
                </span>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  金属加工・ダイカスト・EMS調達
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">
                  プラスチック以外のCNC精密加工、板金、プレス、ダイカスト、鋳造、ロストワックス、PCBA等も実績豊富。最適工場を選定提案します。
                </p>
                <Link
                  href="/services#network"
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-900 hover:text-red-600"
                >
                  <span>製造ネットワークを見る</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REVERSE ENGINEERING SPOTLIGHT */}
      <section className="py-16 bg-slate-900 text-white border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-400">
                REVERSE ENGINEERING
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight jp-keep-phrase">
                「取引先工場が廃業した」「図面がない」——現物サンプルから部品を再生します。
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                図面が残っていない、あるいは現物と図面が食い違っている部品でもご安心ください。現物サンプルを3Dスキャンし、3Dデータ・図面作成、金型製作、ベトナムでの低コスト量産までワンストップで対応いたします。少ロットのご相談も歓迎しております。
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/reverse-engineering"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-sm transition-colors"
                >
                  <span>リバースエンジニアリングの詳細へ</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-slate-800/70 border border-slate-700 rounded-2xl p-6 space-y-4">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  現物再生 4ステップ対応フロー
                </p>
                <ol className="space-y-3 text-sm">
                  {[
                    "現物サンプルを3Dスキャン計測",
                    "量産向け3Dデータ・製作図面を作成",
                    "金型製作および初回試作（T1）確認",
                    "ベトナム自社・提携工場で低コスト量産",
                  ].map((step, idx) => (
                    <li
                      key={step}
                      className="flex items-center gap-3 bg-slate-900/70 border border-slate-700/70 rounded-lg px-4 py-3"
                    >
                      <span className="w-7 h-7 rounded-full bg-red-600 text-white text-xs font-black flex items-center justify-center shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="font-medium text-slate-100">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY AKAPLA & QUALITY COMMITMENT */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 mb-2">
                  WHY AKAPLA
                </p>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight jp-keep-phrase">
                  日本工学とベトナム工場を結ぶ、信頼できる架け橋
                </h2>
              </div>
              <p className="text-slate-600 text-base leading-relaxed">
                ベトナムでの製造委託における最大の課題は「品質管理」と「コミュニケーション」です。AKAPLAでは、日系企業での勤務経験または日本への留学・就労経験を持つスタッフが、日本水準のQCD（品質・コスト・納期）を徹底管理いたします。
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                {CORE_ADVANTAGES.map((adv) => (
                  <div
                    key={adv.number}
                    className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs"
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className="text-xs font-mono font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded">
                        {adv.number}
                      </span>
                      <h3 className="font-bold text-slate-900 text-base">
                        {adv.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed mb-2.5">
                      {adv.summary}
                    </p>
                    <p className="text-xs font-semibold text-blue-900 flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-700 shrink-0 mt-0.5" />
                      <span>{adv.highlight}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Balanced Visual Column (Fixing tall jis.png ratio) */}
            <div className="lg:col-span-5 space-y-5">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-white">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="/jis.png"
                    alt="日本品質基準（JIS）に基づくブリッジエンジニア品質管理"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="bg-blue-950 text-white p-5 flex items-center gap-4">
                  <ShieldCheck className="w-10 h-10 text-red-400 shrink-0" />
                  <div>
                    <p className="text-sm font-bold">
                      日本品質基準（JIS）への100%コミットメント
                    </p>
                    <p className="text-xs text-blue-200 mt-0.5">
                      材料受入〜出荷前まで独立した現地QCチェックを実施
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden border border-slate-200 bg-white shadow-xs">
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src="/images/qc-inspection.jpeg"
                    alt="ベトナム工場での出荷前品質検品作業"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-4 py-3 text-xs text-slate-600 flex items-center justify-between">
                  <span className="font-semibold text-slate-800">
                    現地スタッフによる外観・品質検品の様子
                  </span>
                  <Link
                    href="/equipment#quality"
                    className="text-blue-800 font-bold hover:underline"
                  >
                    品質体制詳細 →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7-STEP PROCESS SUMMARY */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 mb-2">
                WORKFLOW
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
                安心・明快な7ステップのお取引フロー
              </h2>
            </div>
            <Link
              href="/flow"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-900 hover:text-red-600 transition-colors"
            >
              <span>各ステップの詳細・FAQを見る</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="relative">
            {/* Properly centered horizontal line for w-14 h-14 circles (top-7 = 28px) */}
            <div
              className="hidden lg:block absolute top-7 left-6 right-6 h-0.5 bg-slate-200 z-0"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-6 relative z-10">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="bg-slate-50 lg:bg-transparent border border-slate-200 lg:border-0 rounded-xl p-5 lg:p-0 flex flex-col lg:items-center lg:text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-white border-4 border-blue-950 flex items-center justify-center text-xl font-black text-blue-950 shadow-sm mb-4 shrink-0">
                    {step.number}
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 mb-2 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TQC GROUP OPERATING STRUCTURE & DOFOLLOW ECOSYSTEM HUB */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-2xl p-8 md:p-10 shadow-xs">
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-900 bg-blue-50 px-3 py-1 rounded border border-blue-100">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>日本法人窓口・運営グループ体制</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 jp-keep-phrase">
                  東京の運営会社「TQC株式会社」とベトナム現地法人の一体体制
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  AKAPLAは、東京都豊島区に本社を置く{" "}
                  <a
                    href={COMPANY_INFO.japan.url}
                    target="_blank"
                    rel="noopener"
                    className="text-blue-800 font-bold hover:underline"
                  >
                    TQC株式会社（運営会社）
                  </a>{" "}
                  の主要事業のひとつとして運営されています。日本国内での商談・契約・日本語窓口はTQC株式会社が担い、現地での成形・品質検査・工場管理はベトナム法人「AKAPLA COMPANY LIMITED」が直轄することで、海外調達特有の不安を解消しています。
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  またTQCグループでは、日越B2B取引基盤の一環として、全国約500万社の法人オープンデータを統合した{" "}
                  <a
                    href="https://kigyoulist.com/ja"
                    target="_blank"
                    rel="noopener"
                    className="text-blue-800 font-bold hover:underline"
                  >
                    法人企業データベース「Kigyou-list（企業リスト）」
                  </a>{" "}
                  を自社開発・運営しており、データに基づいたB2Bパートナー連携を推進しています。
                </p>
                <div className="pt-2">
                  <Link
                    href="/company"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-900 hover:text-red-600 transition-colors"
                  >
                    <span>会社概要・日越拠点情報を見る</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                  <p className="text-xs font-bold text-blue-900">
                    運営会社・日本窓口
                  </p>
                  <p className="font-bold text-slate-900">TQC株式会社</p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    法人番号：{COMPANY_INFO.japan.corporateNumber}
                    <br />
                    {COMPANY_INFO.japan.addressJa}
                    <br />
                    TEL：{COMPANY_INFO.japan.phoneDisplay}
                  </p>
                  <a
                    href={COMPANY_INFO.japan.url}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-800 hover:underline pt-1"
                  >
                    <span>TQC株式会社 公式サイト</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                  <p className="text-xs font-bold text-blue-900">
                    グループB2Bデータ基盤
                  </p>
                  <p className="font-bold text-slate-900">
                    Kigyou-list（企業リスト）
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    経済産業省gBizINFO・ハローワーク・インボイス登録データを統合した全国約500万社の法人企業データベース。
                  </p>
                  <a
                    href="https://kigyoulist.com/ja"
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-800 hover:underline pt-1"
                  >
                    <span>Kigyou-list 公式サイト</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
