import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ShieldCheck, CheckCircle2, Factory, ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import {
  GROUP_VACUUM_MACHINES,
  INJECTION_MACHINES,
  SITE_URL,
} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "保有設備・品質管理体制（射出成形機・真空成形設備・JIS品質管理）",
  description:
    "AKAPLA自社工場の射出成形機4台（日本製鋼所100t・220t、震徳塑料120t・150t）、グループ会社トゥアン・クィン・プラスチックの真空成形機4台・断裁機4台、および日本基準の品質管理体制をご紹介します。",
  alternates: {
    canonical: `${SITE_URL}/equipment`,
  },
};

export default function EquipmentPage() {
  return (
    <>
      <PageHeader
        eyebrow="EQUIPMENT & QUALITY CONTROL"
        title="保有設備・品質管理体制"
        description="ベトナム・フート省の自社射出成形工場とグループ会社の真空成形ライン、そして全スタッフが日本経験を有する品質管理体制により、安定したものづくりを実現しています。"
        breadcrumbs={[
          { label: "ホーム", href: "/" },
          { label: "保有設備・品質管理体制" },
        ]}
      />

      {/* INJECTION MOLDING EQUIPMENT */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 mb-2">
              OWN FACTORY EQUIPMENT
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
              自社保有設備：射出成形機 計4台（100t〜220t）
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              日本製鋼所（Japan Steel Works）製および震徳塑料（Chen De Plastics Machinery）製の射出成形機4台を保有し、試作から量産まで安定した成形品質を維持しています。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-10">
            <figure className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/images/injection-machine-1.jpeg"
                  alt="AKAPLA自社工場 射出成形機ライン（日本製鋼所製等）"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-5 py-3 text-xs font-medium text-slate-600">
                ベトナム・フート省 自社工場 射出成形設備（1）
              </figcaption>
            </figure>
            <figure className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/images/injection-machine-2.jpeg"
                  alt="AKAPLA自社工場 射出成形機（震徳塑料製等）"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-5 py-3 text-xs font-medium text-slate-600">
                ベトナム・フート省 自社工場 射出成形設備（2）
              </figcaption>
            </figure>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-2xs">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-blue-950 text-white">
                  <th className="py-3.5 px-5 font-bold whitespace-nowrap">
                    型締力（Clamping Force）
                  </th>
                  <th className="py-3.5 px-5 font-bold whitespace-nowrap">
                    メーカー（Manufacturer）
                  </th>
                  <th className="py-3.5 px-5 font-bold whitespace-nowrap">
                    タイバー間隔（H×V）
                  </th>
                  <th className="py-3.5 px-5 font-bold whitespace-nowrap">
                    製造年・製造国
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {INJECTION_MACHINES.map((machine) => (
                  <tr
                    key={`${machine.clampingForce}-${machine.tieBar}`}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="py-4 px-5 font-bold text-blue-950 whitespace-nowrap">
                      {machine.clampingForce}
                    </td>
                    <td className="py-4 px-5 text-slate-800">
                      {machine.manufacturer}
                    </td>
                    <td className="py-4 px-5 font-mono text-slate-700 whitespace-nowrap">
                      {machine.tieBar}
                    </td>
                    <td className="py-4 px-5 text-slate-600 whitespace-nowrap">
                      {machine.yearOrigin}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* GROUP COMPANY VACUUM FORMING EQUIPMENT */}
      <section className="py-16 md:py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 mb-2">
              GROUP COMPANY EQUIPMENT
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3 jp-keep-phrase">
              グループ会社（トゥアン・クィン・プラスチック）真空成形設備
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              グループ会社「Tuan Quynh Plastic」の真空成形ラインを活用し、PET・PS・PP・PVC等の各種プラスチックトレーを安定生産しています。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-10">
            <figure className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/images/vacuum-forming-machine.jpeg"
                  alt="グループ会社 真空成形機（4台）"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-5 py-3 text-xs font-medium text-slate-600">
                真空成形機 4台（最大成形エリア W600×L900mm）
              </figcaption>
            </figure>
            <figure className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/images/die-cutting-machine.jpeg"
                  alt="グループ会社 断裁機（4台・40トン）"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-5 py-3 text-xs font-medium text-slate-600">
                断裁機（Die Cutting Machine）4台（圧力 40 ton）
              </figcaption>
            </figure>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-2xs">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="py-3.5 px-5 font-bold whitespace-nowrap">
                    設備名称
                  </th>
                  <th className="py-3.5 px-5 font-bold whitespace-nowrap">
                    台数
                  </th>
                  <th className="py-3.5 px-5 font-bold whitespace-nowrap">
                    メーカー
                  </th>
                  <th className="py-3.5 px-5 font-bold whitespace-nowrap">
                    主要仕様
                  </th>
                  <th className="py-3.5 px-5 font-bold whitespace-nowrap">
                    製造年・製造国
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {GROUP_VACUUM_MACHINES.map((eq) => (
                  <tr
                    key={eq.name}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="py-4 px-5 font-bold text-slate-900">
                      {eq.name}
                    </td>
                    <td className="py-4 px-5 font-bold text-blue-900 whitespace-nowrap">
                      {eq.units}
                    </td>
                    <td className="py-4 px-5 text-slate-700">
                      {eq.manufacturer}
                    </td>
                    <td className="py-4 px-5 text-slate-700">{eq.spec}</td>
                    <td className="py-4 px-5 text-slate-600 whitespace-nowrap">
                      {eq.yearOrigin}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* QUALITY MANAGEMENT SYSTEM */}
      <section id="quality" className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-900 bg-blue-50 border border-blue-100 px-3 py-1 rounded">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>QUALITY ASSURANCE</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 jp-keep-phrase">
                日本基準の品質管理（QC）と、日系経験者による一貫サポート
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                AKAPLAのスタッフ全員が日系企業での勤務経験、または日本への留学・就労経験を持っています。日本のものづくり現場で求められる細やかな品質意識と報連相を徹底し、安心してお任せいただける体制を整えています。
              </p>

              <ul className="space-y-4 pt-2">
                {[
                  {
                    title: "深い日本文化・現場理解",
                    desc: "日本語が堪能で日本の製造現場を経験したエンジニア・管理スタッフが直接窓口を務めます。",
                  },
                  {
                    title: "工程ごとの独立QCチェック",
                    desc: "材料受入から成形・加工・出荷前最終検品まで、日本品質基準（JIS）を意識した段階的な検査を行います。",
                  },
                  {
                    title: "現地工場見学・視察の受入れ",
                    desc: "フート省工場はハノイ市中心部から車で約60分。ご発注前の工場見学や日本語通訳サポートにも対応しています。",
                  },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-900 text-sm">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Link
                  href="/company"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-900 hover:text-red-600 transition-colors"
                >
                  <Factory className="w-4 h-4" />
                  <span>工場アクセス・会社概要を見る</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
              <figure className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden sm:col-span-2">
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src="/images/qc-inspection.jpeg"
                    alt="出荷前の外観・品質検品作業"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-4 py-3 text-xs text-slate-600 font-medium">
                  製品一点ごとの目視・梱包前検品体制
                </figcaption>
              </figure>
              <figure className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden sm:col-span-2">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src="/jis.png"
                    alt="日越ブリッジエンジニアによる技術確認"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <figcaption className="px-4 py-3 text-xs text-slate-600 font-medium">
                  日本品質基準（JIS）への100%コミットメント
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
