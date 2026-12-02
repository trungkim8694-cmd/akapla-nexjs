import type { Metadata } from "next";
import { Inter, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { COMPANY_INFO, SITE_URL } from "@/lib/site-data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-noto-sans-jp",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "AKAPLA｜ベトナム製造パートナー・プラスチック射出成形・リバースエンジニアリング（TQC株式会社運営）",
    template: "%s｜AKAPLA（TQC株式会社運営）",
  },
  description:
    "AKAPLA（アカプラ）は、TQC株式会社が運営する日越B2B製造・サプライチェーンパートナーです。ベトナム自社工場のプラスチック射出成形・グループ会社の真空成形（プラトレー）・図面なしのリバースエンジニアリングから100社超の工場網による金属加工調達まで、日本基準の品質管理で一貫対応します。",
  keywords: [
    "AKAPLA",
    "ベトナム製造委託",
    "ベトナム プラスチック射出成形",
    "ベトナム 真空成形 プラトレー",
    "リバースエンジニアリング 3Dスキャン",
    "図面なし 部品再生",
    "日越B2Bサプライチェーン",
    "TQC株式会社",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: SITE_URL,
    siteName: "AKAPLA（日越B2B製造パートナー）",
    title:
      "AKAPLA｜ベトナム製造パートナー・プラスチック射出成形・リバースエンジニアリング",
    description:
      "日本品質の技術を、ベトナムの製造力で。自社射出成形設備・真空成形・図面なし部品再生・100社超の提携工場網で日本企業の調達課題を解決します。",
    images: [
      {
        url: "/akapla.png",
        width: 1920,
        height: 751,
        alt: "AKAPLA ベトナム製造パートナー",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AKAPLA｜ベトナム製造パートナー（TQC株式会社運営）",
    description:
      "プラスチック射出成形・真空成形・図面なしリバースエンジニアリング・金属加工調達を日本基準の品質管理で一貫支援。",
    images: ["/akapla.png"],
  },
};

const rootJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "AKAPLA（AKAPLA COMPANY LIMITED）",
      alternateName: ["CÔNG TY TNHH AKAPLA", "アカプラ"],
      url: SITE_URL,
      logo: `${SITE_URL}/akapla.png`,
      email: COMPANY_INFO.email,
      telephone: COMPANY_INFO.vietnam.phoneHref,
      taxID: COMPANY_INFO.vietnam.taxId,
      foundingDate: "2017-06",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Thôn Hà Trì, Xã Vĩnh Tường",
        addressRegion: "Phú Thọ",
        addressCountry: "VN",
      },
      parentOrganization: {
        "@type": "Organization",
        "@id": "https://tqc-jp.com/#organization",
        name: "TQC株式会社",
        url: "https://tqc-jp.com",
        taxID: COMPANY_INFO.japan.corporateNumberPlain,
        telephone: COMPANY_INFO.japan.phoneHref,
        address: {
          "@type": "PostalAddress",
          streetAddress: "南池袋二丁目33-6 佐藤ビルディング3F",
          addressLocality: "豊島区",
          addressRegion: "東京都",
          postalCode: "171-0022",
          addressCountry: "JP",
        },
      },
      sameAs: [
        "https://tqc-jp.com",
        "https://kigyoulist.com/ja",
        "https://www.keibai-koubai.com",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "AKAPLA｜ベトナム製造パートナー",
      inLanguage: "ja",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${inter.variable} ${notoSansJP.variable}`}
      suppressHydrationWarning
    >
      <body
        className="min-h-screen flex flex-col bg-white text-slate-900 font-sans antialiased"
        suppressHydrationWarning
      >
        <JsonLd data={rootJsonLd} />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
