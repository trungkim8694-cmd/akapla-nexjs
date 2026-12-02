import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  CheckCircle2,
  Recycle,
  Clock,
  Layers,
  Factory,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import {
  COMPANY_INFO,
  NETWORK_CAPABILITIES,
  SITE_URL,
} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "事業内容・対応分野（射出成形・真空成形・金属加工調達）",
  description:
    "AKAPLAの事業内容。ベトナム自社工場のプラスチック射出成形、グループ会社の真空成形（PET・PS・PP・PVCプラトレー）、再生材による循環型生産、100社超の提携工場網によるCNC・板金・ダイカスト・鋳造・PCBA調達をご紹介します。",
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="SERVICES & NETWORK"
        title="事業内容・対応分野"
        description="自社工場のプラスチック射出成形・グループ会社の真空成形（プラトレー）を軸に、環境配慮の循環型生産から100社以上のパートナー工場網を活用した金属加工・電子機器調達まで、お客様に最適な製造ルートをご提案します。"
        breadcrumbs={[
          { label: "ホーム", href: "/" },
          { label: "事業内容・対応分野" },
        ]}
      />

      {/* 4 CORE SERVICE AREAS */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 mb-2">
              MANUFACTURING DOMAINS
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
              プラスチック成形から金属・電子領域までワンストップ対応
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              小ロット試作から量産まで、要求品質・ご予算・納期に応じて自社設備とベトナム全土の提携工場を組み合わせた最適解を提案いたします。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {NETWORK_CAPABILITIES.map((item) => (
              <div
                key={item.category}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-xs font-bold px-3 py-1 rounded bg-blue-950 text-white mb-4">
                    {item.badge}
                  </span>
                  <h3 className="text-xl font-extrabold text-slate-900 mb-3">
                    {item.category}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {item.description}
                  </p>
                </div>
                <ul className="space-y-2 pt-4 border-t border-slate-200">
                  {item.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-center gap-2 text-sm font-medium text-slate-800"
                    >
                      <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPEED & TRIAL SAMPLE SECTION */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-red-700 bg-red-50 border border-red-200 px-3 py-1 rounded">
                <Clock className="w-3.5 h-3.5" />
                <span>スピード＆低価格対応</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 jp-keep-phrase">
                樹脂・ゴムパーツ関係は、発注〜初回試作（T1）まで最短2週間で対応
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                ベトナムの幅広いローカルネットワークと自社成形設備を連動させることで、日本国内では難しい「低価格」と「短納期」を両立しています。急な設計変更や短納期のご相談も、まずは現物や仕様の概要をお聞かせください。
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/equipment"
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-lg bg-blue-950 hover:bg-blue-900 text-white text-sm font-bold transition-colors"
                >
                  <Factory className="w-4 h-4" />
                  <span>自社・グループ保有設備を見る</span>
                </Link>
                <Link
                  href="/reverse-engineering"
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-sm font-bold transition-colors"
                >
                  <span>図面がない方はこちら</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <figure className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="/images/resin-rubber-samples.jpeg"
                    alt="樹脂・ゴムパーツ試作サンプル"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="p-3 text-xs text-slate-600 font-medium">
                  樹脂・ゴムパーツ成形サンプル
                </figcaption>
              </figure>
              <figure className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="/images/metal-bracket-sample.jpeg"
                    alt="金属加工・プレス加工品サンプル"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="p-3 text-xs text-slate-600 font-medium">
                  金属加工・プレス・ロストワックス実績品
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* CIRCULAR / RECYCLED PRODUCTION */}
      <section id="recycling" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded mb-3">
              <Recycle className="w-3.5 h-3.5" />
              <span>環境配慮・循環型生産</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3 jp-keep-phrase">
              再生材・バイオマスプラスチックを活用した「循環型生産」に対応
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              成形工程で発生する不良品や端材（トリミングロス）を粉砕・リペレットし、再びプラスチックトレー等の製品として活用する循環型生産を志向しています。環境負荷を考慮した再生材・バイオマスプラスチックでの成形実績がございます。
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: "STEP 01",
                title: "成形不良・端材の回収",
                desc: "真空成形等で発生する端材（トリミングロス）や成形不良品を分別・回収します。",
                img: "/images/recycle-trimming.jpeg",
                alt: "プラスチック成形端材（トリミングロス）",
              },
              {
                step: "STEP 02",
                title: "粉砕・リペレット化",
                desc: "回収した樹脂端材を粉砕処理し、再利用可能なペレット・再生原料へと加工します。",
                img: "/images/recycle-pellets.jpeg",
                alt: "粉砕・リペレット化された再生樹脂原料",
              },
              {
                step: "STEP 03",
                title: "プラスチックトレー等へ再成形",
                desc: "PET・PS・PP・PVC等のトレー製品として再活用し、環境負荷とコストの低減を両立します。",
                img: "/images/recycle-tray.jpeg",
                alt: "再生材で成形されたプラスチックトレー",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={item.img}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1">
                  <span className="text-xs font-mono font-bold text-emerald-700">
                    {item.step}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 mt-1 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXTENSIVE VIETNAM PARTNER NETWORK */}
      <section
        id="network"
        className="py-20 bg-slate-50 border-t border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-6 mb-12">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 mb-2">
                MANUFACTURING NETWORK
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mb-3 jp-keep-phrase">
                日系・外資系を問わない100社以上のベトナム製造ネットワーク
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                プラスチック製品以外の業種にも幅広いパートナー工場網を有しており、あらゆるニーズ・規模・難易度に対して最適な工場を選定します。日本側での取引支援は運営会社の{" "}
                <a
                  href={COMPANY_INFO.japan.url}
                  target="_blank"
                  rel="noopener"
                  className="text-blue-800 font-bold hover:underline"
                >
                  TQC株式会社
                </a>{" "}
                が連携して対応いたします。
              </p>
            </div>
            <div className="bg-blue-950 text-white px-7 py-5 rounded-xl shadow-sm shrink-0 flex items-center gap-4">
              <span className="text-4xl font-black">100+</span>
              <span className="text-xs font-bold leading-snug text-blue-100">
                戦略的提携
                <br />
                パートナー工場
              </span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              {
                title: "多様な専門分野",
                desc: "CNC精密加工、射出成形、板金、プレス、ダイカスト、鋳造、ロストワックス、電子機器（EMS）まで幅広く対応。",
              },
              {
                title: "大規模生産体制",
                desc: "小ロット試作から大規模量産まで、ベトナム各地の提携拠点と連携して柔軟に生産体制を構築します。",
              },
              {
                title: "厳選された品質基準",
                desc: "ISO取得済みかつ日本企業との取引実績が豊富な工場を中心に、案件要件に合う製造先を選定します。",
              },
              {
                title: "高い柔軟性と対応力",
                desc: "急な設計変更や短納期、複数工法にまたがるアッセンブリー調達にもネットワークを活かして対応します。",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs"
              >
                <Layers className="w-6 h-6 text-blue-900 mb-3" />
                <h3 className="text-base font-bold text-slate-900 mb-2">
                  {card.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Localized Japanese Banner over /akapla.png */}
          <div className="relative rounded-2xl overflow-hidden h-56 sm:h-64 shadow-md border border-slate-200">
            <img
              src="/akapla.png"
              alt="ベトナム工場の生産ライン"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-950/70 via-blue-950/45 to-slate-950/55 flex items-center justify-center px-6 text-center">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-400">
                  JAPANESE QUALITY × VIETNAMESE MANUFACTURING
                </p>
                <p className="text-white font-extrabold text-xl sm:text-2xl leading-snug jp-keep-phrase">
                  日本の技術管理で支える、確かなベトナム製造品質
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
