import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { COMPANY_INFO, SITE_URL } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "プライバシーポリシー・秘密保持（NDA）方針",
  description:
    "AKAPLA（運営：TQC株式会社・現地法人：AKAPLA COMPANY LIMITED）における個人情報保護方針およびお預かりする技術情報・図面等の秘密保持（NDA）方針について定めています。",
  alternates: {
    canonical: `${SITE_URL}/privacy`,
  },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="PRIVACY & CONFIDENTIALITY"
        title="プライバシーポリシー・秘密保持（NDA）方針"
        description="AKAPLA（運営会社：TQC株式会社、ベトナム現地法人：AKAPLA COMPANY LIMITED）は、お客様からお預かりする個人情報および技術・設計情報を厳重に管理いたします。"
        breadcrumbs={[
          { label: "ホーム", href: "/" },
          { label: "プライバシーポリシー・NDA方針" },
        ]}
      />

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-sm text-slate-700 leading-relaxed">
          <div className="space-y-3">
            <h2 className="text-xl font-extrabold text-slate-900 border-l-4 border-blue-950 pl-3">
              1. 個人情報の利用目的
            </h2>
            <p>
              当サイト（https://www.aka-pla.com）のお問い合わせフォームやメール・お電話等を通じてご提供いただいた貴社名、ご担当者様名、メールアドレス、電話番号、ご相談内容等の情報は、以下の目的の範囲内でのみ利用いたします。
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>お問い合わせ・お見積り依頼・工場見学のご希望に対する回答および連絡</li>
              <li>製造委託・試作・リバースエンジニアリングに関する技術検討およびご提案</li>
              <li>秘密保持契約（NDA）および取引基本契約の締結・履行</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-extrabold text-slate-900 border-l-4 border-blue-950 pl-3">
              2. 技術情報・図面・現物サンプルの秘密保持（NDA方針）
            </h2>
            <p>
              お客様よりご提供いただく製品仕様、図面、3Dデータ、現物サンプルその他の技術情報（以下「秘密情報」）について、以下の通り厳格に管理いたします。
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                秘密情報は、お見積り・製造可能性評価・試作および量産業務の遂行目的以外には一切使用いたしません。
              </li>
              <li>
                お客様の事前の承諾なく、秘密情報を第三者へ開示・提供いたしません（製造評価のために提携工場へ情報共有が必要な場合も、必要最小限の範囲とし秘密保持義務を課します）。
              </li>
              <li>
                お客様指定の秘密保持契約書（NDA）の締結にも個別に対応いたします。
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-extrabold text-slate-900 border-l-4 border-blue-950 pl-3">
              3. 第三者提供の制限および安全管理
            </h2>
            <p>
              法令に基づく場合を除き、ご本人の同意なく個人情報を第三者へ提供いたしません。また、不正アクセス・紛失・漏洩等を防止するため、日本窓口（TQC株式会社）およびベトナム現地法人（AKAPLA COMPANY LIMITED）間で適切なアクセス管理を実施します。
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-extrabold text-slate-900 border-l-4 border-blue-950 pl-3">
              4. お問い合わせ窓口
            </h2>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-2">
              <p className="font-bold text-slate-900">
                運営会社：{COMPANY_INFO.japan.legalName}（法人番号：{COMPANY_INFO.japan.corporateNumber}）
              </p>
              <p>{COMPANY_INFO.japan.addressJa}</p>
              <p>TEL：{COMPANY_INFO.japan.phoneDisplay} ／ FAX：{COMPANY_INFO.japan.faxDisplay}</p>
              <p>
                現地法人：{COMPANY_INFO.vietnam.legalName}（{COMPANY_INFO.vietnam.addressLocal}）
              </p>
              <p>
                メール窓口：
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-blue-800 font-bold hover:underline"
                >
                  {COMPANY_INFO.email}
                </a>
              </p>
            </div>
          </div>

          <div className="pt-4">
            <Link
              href="/contact"
              className="inline-flex items-center px-6 py-3 rounded-lg bg-blue-950 hover:bg-blue-900 text-white font-bold text-xs transition-colors"
            >
              お問い合わせフォームへ戻る
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
