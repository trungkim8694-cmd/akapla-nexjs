import React from "react";
import type { Metadata } from "next";
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  FileText,
  Globe,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import { COMPANY_INFO, SITE_URL } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "会社概要・アクセス・TQCグループ運営体制",
  description:
    "AKAPLA COMPANY LIMITED（ベトナム・フート省）および運営会社・日本窓口であるTQC株式会社（東京都豊島区・法人番号4-0133-0104-8678）の会社概要、アクセス情報、TQCグループ関連サービス（Kigyou-list等）をご紹介します。",
  alternates: {
    canonical: `${SITE_URL}/company`,
  },
};

export default function CompanyPage() {
  const vnRows = [
    {
      label: "社名",
      value: `${COMPANY_INFO.vietnam.legalName}（${COMPANY_INFO.vietnam.localName}）`,
    },
    { label: "設立", value: COMPANY_INFO.vietnam.established },
    { label: "代表者", value: COMPANY_INFO.vietnam.director },
    { label: "資本金", value: COMPANY_INFO.vietnam.capital },
    { label: "従業員数", value: COMPANY_INFO.vietnam.employees },
    { label: "企業コード（MSDN）", value: COMPANY_INFO.vietnam.taxId },
    { label: "事業内容", value: COMPANY_INFO.vietnam.businessSummary },
    {
      label: "所在地",
      value: `${COMPANY_INFO.vietnam.addressLocal}（${COMPANY_INFO.vietnam.addressJa}）`,
    },
    { label: "連絡先（日本語担当）", value: COMPANY_INFO.vietnam.phoneDisplay },
    { label: "メールアドレス", value: COMPANY_INFO.email },
  ];

  const jpRows = [
    {
      label: "社名",
      value: `${COMPANY_INFO.japan.legalName}（${COMPANY_INFO.japan.enName}）`,
    },
    { label: "法人番号", value: COMPANY_INFO.japan.corporateNumber },
    { label: "代表取締役", value: COMPANY_INFO.japan.director },
    { label: "設立", value: COMPANY_INFO.japan.established },
    { label: "資本金", value: COMPANY_INFO.japan.capital },
    { label: "本社所在地", value: COMPANY_INFO.japan.addressJa },
    { label: "ベトナム支社", value: COMPANY_INFO.japan.vietnamOffice },
    {
      label: "TEL / FAX",
      value: `TEL：${COMPANY_INFO.japan.phoneDisplay} ／ FAX：${COMPANY_INFO.japan.faxDisplay}`,
    },
    { label: "メールアドレス", value: COMPANY_INFO.japan.email },
    { label: "許認可", value: COMPANY_INFO.japan.license },
  ];

  return (
    <>
      <PageHeader
        eyebrow="COMPANY PROFILE"
        title="会社概要・アクセス"
        description="ベトナム現地工場法人「AKAPLA COMPANY LIMITED」と、日本窓口・運営会社である「TQC株式会社」の2拠点体制により、安心してご相談いただける日越B2Bサプライチェーンを構築しています。"
        breadcrumbs={[
          { label: "ホーム", href: "/" },
          { label: "会社概要・アクセス" },
        ]}
      />

      {/* VIETNAM FACTORY ENTITY */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 mb-2">
                VIETNAM FACTORY &amp; LOCAL ENTITY
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6">
                ベトナム工場・現地法人（AKAPLA COMPANY LIMITED）
              </h2>

              <div className="border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
                <dl className="divide-y divide-slate-200 text-sm">
                  {vnRows.map((row) => (
                    <div
                      key={row.label}
                      className="grid sm:grid-cols-12 bg-white"
                    >
                      <dt className="sm:col-span-4 bg-slate-50 px-5 py-4 font-bold text-slate-800 border-b sm:border-b-0 sm:border-r border-slate-200">
                        {row.label}
                      </dt>
                      <dd className="sm:col-span-8 px-5 py-4 text-slate-700 leading-relaxed">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-5 bg-amber-50 border border-amber-200 rounded-xl p-5 text-xs sm:text-sm text-amber-950 leading-relaxed flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">現地工場アクセス（ハノイ中心部より車で約60分）</p>
                  <p className="mt-1">{COMPANY_INFO.vietnam.accessNote}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-5">
              <figure className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden shadow-2xs">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="/images/company-signboard.jpeg"
                    alt="CÔNG TY TNHH AKAPLA 現地法人銘板（MSDN 2500747386）"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <figcaption className="px-4 py-3 text-xs text-slate-600 leading-relaxed">
                  ベトナム現地法人「CÔNG TY TNHH AKAPLA」（企業コード：2500747386）
                </figcaption>
              </figure>

              <div className="bg-blue-950 text-white rounded-2xl p-6 space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-red-400">
                  COMPANY PROFILE PDF
                </p>
                <p className="text-sm font-bold leading-snug">
                  設備写真・工場案内をまとめた会社案内PDFをダウンロードいただけます
                </p>
                <a
                  href="/company-profile.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-lg bg-white text-blue-950 hover:bg-slate-100 font-bold text-xs transition-colors"
                >
                  <FileText className="w-4 h-4 text-red-600" />
                  <span>会社案内PDF（2026年3月版）</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* JAPAN OPERATING COMPANY (TQC) */}
      <section className="py-16 md:py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 mb-2">
              OPERATING COMPANY &amp; JAPAN DESK
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
              運営会社・日本窓口（TQC株式会社）
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              AKAPLAは、東京・池袋に本社を構える{" "}
              <a
                href={COMPANY_INFO.japan.url}
                target="_blank"
                rel="noopener"
                className="text-blue-800 font-bold hover:underline"
              >
                TQC株式会社（TQC Co., Ltd.）
              </a>{" "}
              が運営する日越B2Bサプライチェーン事業です。日本国内での初回ご相談・ご商談・ご契約窓口として安心してお問い合わせいただけます。
            </p>
          </div>

          <div className="border border-slate-200 rounded-xl overflow-hidden shadow-2xs bg-white">
            <dl className="divide-y divide-slate-200 text-sm">
              {jpRows.map((row) => (
                <div key={row.label} className="grid sm:grid-cols-12">
                  <dt className="sm:col-span-3 bg-slate-50 px-5 py-4 font-bold text-slate-800 border-b sm:border-b-0 sm:border-r border-slate-200">
                    {row.label}
                  </dt>
                  <dd className="sm:col-span-9 px-5 py-4 text-slate-700 leading-relaxed">
                    {row.value}
                  </dd>
                </div>
              ))}
              <div className="grid sm:grid-cols-12">
                <dt className="sm:col-span-3 bg-slate-50 px-5 py-4 font-bold text-slate-800 border-b sm:border-b-0 sm:border-r border-slate-200">
                  公式ウェブサイト
                </dt>
                <dd className="sm:col-span-9 px-5 py-4">
                  <a
                    href={COMPANY_INFO.japan.url}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1.5 text-blue-800 font-bold hover:underline"
                  >
                    <span>https://tqc-jp.com（TQC株式会社 公式サイト）</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* TQC GROUP ECOSYSTEM — DOFOLLOW HUB */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-900 bg-blue-50 border border-blue-100 px-3 py-1 rounded mb-3">
              <Globe className="w-3.5 h-3.5" />
              <span>TQC GROUP ECOSYSTEM</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
              TQC株式会社 運営サービス・グループ事業
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              運営会社であるTQC株式会社は、日越B2B製造サプライチェーン「AKAPLA」に加え、法人企業データベースや不動産ソリューションなど4つの事業柱を展開しています。
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {COMPANY_INFO.ecosystem.map((service) => (
              <div
                key={service.url}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between hover:border-blue-300 transition-colors"
              >
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-900 mb-2">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>{service.subtitle}</span>
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 mb-2.5">
                    {service.name}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>
                <a
                  href={service.url}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-800 hover:text-red-600 transition-colors"
                >
                  <span>{service.anchor}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
              </div>
            ))}
          </div>

          <div className="mt-10 grid sm:grid-cols-2 gap-4 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-5">
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-red-600 shrink-0" />
              <span>
                東京窓口：{COMPANY_INFO.japan.phoneDisplay} ／ ベトナム直通：
                {COMPANY_INFO.vietnam.phoneDisplay}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-red-600 shrink-0" />
              <span>
                メール窓口：
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-blue-800 font-semibold hover:underline"
                >
                  {COMPANY_INFO.email}
                </a>
              </span>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
