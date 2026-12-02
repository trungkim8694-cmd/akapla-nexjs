export const SITE_URL = "https://www.aka-pla.com";

export const COMPANY_INFO = {
  brandName: "AKAPLA",
  brandJa: "AKAPLA（アカプラ）",
  tagline: "日本品質の技術を、ベトナムの製造力で。",
  email: "info@aka-pla.com",
  vietnam: {
    legalName: "AKAPLA COMPANY LIMITED",
    localName: "CÔNG TY TNHH AKAPLA",
    taxId: "2500747386",
    established: "2017年6月",
    director: "PHAN VAN THE（ファン・テー）",
    capital: "30億ベトナムドン（VND）",
    employees: "9名（2026年3月時点）",
    addressLocal: "Thôn Hà Trì, Xã Vĩnh Tường, Tỉnh Phú Thọ, Việt Nam",
    addressJa: "ベトナム フート省 ビントゥオン社 ハチ村（ハノイ市中心部より車で約60分）",
    phoneDisplay: "+84 (0) 915-228-612（日本語担当：テー）",
    phoneHref: "+84915228612",
    accessNote:
      "番地表記がないエリアのため、現地へお越しの際は事前に上記番号（日本語担当：テー）までお電話ください。",
    businessSummary:
      "プラスチック射出成形品、真空成形品（プラトレー）、金型その他、ダイカスト製品、鋳造品等の製造・販売および日越B2B調達支援",
  },
  japan: {
    legalName: "TQC株式会社",
    enName: "TQC Co., Ltd.",
    corporateNumber: "4-0133-0104-8678",
    corporateNumberPlain: "4013301048678",
    director: "栗本 賢之（Masayuki Kurimoto）",
    established: "2022年2月9日",
    capital: "2,055万円",
    postalCode: "〒171-0022",
    addressJa: "〒171-0022 東京都豊島区南池袋二丁目33-6 佐藤ビルディング3F",
    vietnamOffice: "P3-17, Vinhomes Ocean Park 1, Gia Lam, Hanoi, Vietnam",
    phoneDisplay: "03-6907-1219",
    phoneHref: "+81369071219",
    faxDisplay: "(03) 6701-2399",
    email: "info@tqc-jp.com",
    url: "https://tqc-jp.com",
    license: "東京都知事 (1) 第107650号（宅地建物取引業免許）",
  },
  ecosystem: [
    {
      name: "TQC株式会社",
      subtitle: "運営会社・日本窓口",
      url: "https://tqc-jp.com",
      anchor: "TQC株式会社 公式サイト",
      description:
        "東京・池袋に本社を構え、日越B2Bサプライチェーン（AKAPLA）、法人企業データベース、不動産仲介、競売物件調査を展開する運営母体です。",
    },
    {
      name: "Kigyou-list（企業リスト）",
      subtitle: "全国約500万社 法人企業データベース",
      url: "https://kigyoulist.com/ja",
      anchor: "法人企業データベース「Kigyou-list（企業リスト）」",
      description:
        "TQC株式会社が自社開発・運営する日本最大級のB2B企業データ基盤。経済産業省gBizINFO・ハローワーク・インボイス登録データを統合し、取引先調査や営業リスト作成を支援します。",
    },
    {
      name: "Keibai-Koubai",
      subtitle: "競売・公売物件ポータル",
      url: "https://www.keibai-koubai.com/",
      anchor: "競売・公売物件ポータル「Keibai-Koubai」",
      description:
        "TQC株式会社が運営する、全国の裁判所競売・公売物件の情報分析および法務・入札サポートポータルです。",
    },
  ],
} as const;

export const NAV_LINKS = [
  { href: "/", label: "ホーム" },
  { href: "/services", label: "事業内容" },
  { href: "/reverse-engineering", label: "リバースエンジニアリング" },
  { href: "/equipment", label: "保有設備・品質" },
  { href: "/flow", label: "お取引の流れ" },
  { href: "/company", label: "会社概要" },
] as const;

export const CORE_ADVANTAGES = [
  {
    number: "01",
    title: "スピード＆低価格対応",
    summary:
      "自社工場と幅広いローカルネットワークを活用し、日本国内では難しい「低価格」と「短納期」を両立します。",
    highlight: "樹脂・ゴムパーツ関係は、発注〜初回試作（T1）まで最短2週間で対応実績あり",
  },
  {
    number: "02",
    title: "日本基準の品質重視体制",
    summary:
      "スタッフ全員が日系企業での勤務経験、または日本への留学・就労経験を有しています。日本のものづくり文化と要求品質を深く理解した体制で対応します。",
    highlight: "材料受入から出荷前まで、JIS基準を意識した独立QCチェックを実施",
  },
  {
    number: "03",
    title: "図面なしでも対応できる技術力",
    summary:
      "生産委託先工場の廃業や図面紛失でお困りの部品も、現物サンプルの3Dスキャンから図面化・金型製作・量産まで一貫して再生できます。",
    highlight: "少ロット歓迎・現物からのリバースエンジニアリング対応",
  },
  {
    number: "04",
    title: "再生材活用と100社超の工場網",
    summary:
      "成形端材のリペレットやバイオマスプラスチック等の循環型生産に対応。さらに日系・外資系問わず100社以上のパートナー工場と連携し、金属・電子領域まで最適解を提案します。",
    highlight: "プラスチックからCNC・板金・ダイカスト・PCBAまでワンストップ相談",
  },
] as const;

export const INJECTION_MACHINES = [
  {
    clampingForce: "100 ton",
    manufacturer: "日本製鋼所（Japan Steel Works）",
    tieBar: "410 × 410 mm",
    yearOrigin: "2012年製・日本製",
  },
  {
    clampingForce: "120 ton",
    manufacturer: "震徳塑料（Chen De Plastics Machinery）",
    tieBar: "460 × 460 mm",
    yearOrigin: "2016年製・台湾製",
  },
  {
    clampingForce: "150 ton",
    manufacturer: "震徳塑料（Chen De Plastics Machinery）",
    tieBar: "530 × 510 mm",
    yearOrigin: "2016年製・台湾製",
  },
  {
    clampingForce: "220 ton",
    manufacturer: "日本製鋼所（Japan Steel Works）",
    tieBar: "590 × 560 mm",
    yearOrigin: "2012年製・日本製",
  },
] as const;

export const GROUP_VACUUM_MACHINES = [
  {
    name: "真空成形機（Vacuum Forming Machine）",
    units: "4台",
    manufacturer: "迸南電気機械有限公司（Jinnan Electric Machinery）",
    spec: "最大成形エリア：W600 × L900 mm",
    yearOrigin: "2017年製・中国製",
  },
  {
    name: "断裁機（Die Cutting Machine）",
    units: "4台",
    manufacturer: "厚泰機械製造有限公司（Houtai Machinery Manufacturing）",
    spec: "圧力：40 ton",
    yearOrigin: "2019年製・中国製",
  },
] as const;

export const NETWORK_CAPABILITIES = [
  {
    category: "プラスチック射出成形・金型",
    badge: "自社設備対応",
    description:
      "100t〜220tの自社射出成形機（日本製鋼所製・震徳塑料製）による成形および金型製作。樹脂・ゴムパーツは発注からT1試作まで最短2週間のスピード対応実績があります。",
    details: ["射出成形機 4台保有（100t〜220t）", "金型設計・製作・メンテナンス", "小ロット試作〜量産対応"],
  },
  {
    category: "真空成形（プラスチックトレー）",
    badge: "グループ会社設備",
    description:
      "グループ会社「トゥアン・クィン・プラスチック（Tuan Quynh Plastic）」の真空成形機4台・断裁機4台を活用し、各種工業用・搬送用トレーを安定生産します。",
    details: ["対応樹脂：PET、PS、PP、PVC等", "最大成形エリア W600×L900 mm", "再生材・バイオマス材での循環型生産対応"],
  },
  {
    category: "精密機械加工（CNC）・板金・プレス",
    badge: "パートナー工場網",
    description:
      "ベトナム国内の日系・外資系・ローカル優良工場ネットワークから、要求精度やロットに最適な工場を選定し、ブリッジエンジニアが品質と納期を管理します。",
    details: ["CNC旋盤・マシニング精密加工", "板金加工・プレス加工", "表面処理・熱処理の連携対応"],
  },
  {
    category: "ダイカスト・鋳造・ロストワックス・EMS",
    badge: "パートナー工場網",
    description:
      "プラスチック製品にとどまらず、ダイカスト製品、各種鋳造品、ロストワックス製品、PCBA・電子機器組立てまで幅広く実績がございます。",
    details: ["ダイカスト・鋳造・ロストワックス", "PCBA・電子機器（EMS）", "複合部品のワンストップ調達"],
  },
] as const;

export const REVERSE_ENGINEERING_PAINS = [
  "これまで生産を依頼していた国内工場が廃業してしまった",
  "古い部品のため図面が残っていない、または図面と現物が異なっている",
  "既存部品を調達し直したいが、どの製法・材料で作られているか分からない",
] as const;

export const REVERSE_ENGINEERING_STEPS = [
  {
    step: "01",
    title: "現物サンプルを3Dスキャン",
    description:
      "お手元の現物部品をお預かりし、形状・寸法を3Dスキャナーで精密にデジタル計測します。",
  },
  {
    step: "02",
    title: "3Dデータ・図面作成",
    description:
      "スキャンデータをもとに量産に適した3D CADデータおよび製作図面を作成し、お客様へご確認いただきます。",
  },
  {
    step: "03",
    title: "金型製作・試作確認",
    description:
      "確定したデータをもとに金型を製作し、初回試作品（T1）で現物との嵌合や品質を検証します。",
  },
  {
    step: "04",
    title: "ベトナムで低コスト量産",
    description:
      "承認後、ベトナムの自社工場または提携工場にて安定した品質管理のもと低コストで量産・納品いたします。少ロットにも対応可能です。",
  },
] as const;

export const PROCESS_STEPS = [
  {
    number: 1,
    title: "お問い合わせ・ご相談受付",
    description:
      "お問い合わせフォームまたはお電話にて、対象部品の概要・ご希望数量・課題感をお聞かせください。秘密保持契約（NDA）の締結にも対応しております。",
  },
  {
    number: 2,
    title: "技術審査・仕様確認",
    description:
      "日系企業経験を持つブリッジエンジニアが製造可能性、適用材質、品質基準（JIS等）を精査します。図面がない場合は現物サンプルからの3Dスキャンをご提案します。",
  },
  {
    number: 3,
    title: "お見積り・最適工場のご提案",
    description:
      "自社設備および100社以上のパートナー工場ネットワークから最適な製造ルートを選定し、競争力のあるお見積りと納期目安をご提示します。",
  },
  {
    number: 4,
    title: "工場見学・初回試作（T1）",
    description:
      "ご希望に応じてフート省工場の現地視察・通訳サポートや、本発注前の試作（T1）に対応します。樹脂・ゴムパーツ関係は発注から最短2週間でのT1対応実績があります。",
  },
  {
    number: 5,
    title: "ご契約締結・製造条件確定",
    description:
      "法的条件・検査基準・納品スケジュールを明確に合意のうえ、正式契約および製造手配へ進みます。",
  },
  {
    number: 6,
    title: "量産・現地品質検査（QC）",
    description:
      "材料調達から成形・加工・出荷前検査まで、日本語対応のブリッジエンジニアが現地で進捗管理と独立したQCチェックを徹底します。",
  },
  {
    number: 7,
    title: "最終検査・納品・ご精算",
    description:
      "最終検査に合格した製品を梱包・出荷し、日本国内への納品およびご精算を行います。継続的なリピート生産や改善提案も一貫サポートします。",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "図面が残っていない部品でも相談できますか？",
    answer:
      "はい、対応可能です。現物サンプルをご提供いただければ、3Dスキャンによるリバースエンジニアリングで3Dデータおよび製作図面を作成し、金型製作・量産まで一貫して再生いたします。",
  },
  {
    question: "小ロットからの試作や生産も依頼できますか？",
    answer:
      "はい、少ロットのご相談も歓迎しております。小ロット試作から中・大規模量産まで、ベトナム自社設備および提携工場ネットワークを活かして柔軟に対応いたします。",
  },
  {
    question: "試作（T1）までのリードタイムはどのくらいですか？",
    answer:
      "部品の形状や製法によって異なりますが、樹脂・ゴムパーツ関係の例では、発注から初回試作サンプル（T1）まで最短2週間での対応実績がございます。詳しくはお問い合わせ時に目安をご案内します。",
  },
  {
    question: "日本語でのコミュニケーションや日本法人経由の相談は可能ですか？",
    answer:
      "はい、すべて日本語で対応いたします。AKAPLAのスタッフ全員が日系企業での勤務経験または日本への留学・就労経験を有しており、さらに東京・池袋の運営会社「TQC株式会社」の日本窓口でもご相談を承っております。",
  },
  {
    question: "事前にベトナム工場の見学はできますか？",
    answer:
      "はい、可能です。ベトナム・フート省の工場はハノイ市中心部から車で約60分の立地にあり、現地視察や日本語での技術通訳サポートに対応しております。",
  },
  {
    question: "プラスチック以外の金属加工や電子部品も相談できますか？",
    answer:
      "はい、対応しております。自社の射出成形・グループ会社の真空成形に加え、日系・外資系問わず100社以上のパートナー工場ネットワークを通じて、CNC精密機械加工、板金加工、プレス、ダイカスト、鋳造、ロストワックス、PCBA等の実績がございます。",
  },
  {
    question: "初回相談の段階で図面を添付する必要はありますか？またNDAは締結できますか？",
    answer:
      "初回のお問い合わせフォームでは図面のご添付は不要です。まずは概要をご連絡いただき、必要に応じて秘密保持契約（NDA）を締結したうえで、メール等にて安全に図面や仕様書をご共有いただけます。",
  },
] as const;

export const CONTACT_CATEGORIES = [
  "プラスチック射出成形・金型のご相談",
  "真空成形（プラスチックトレー）・再生材のご相談",
  "リバースエンジニアリング（図面なし・廃業対応）",
  "金属加工（CNC・板金・プレス・ダイカスト・鋳造等）",
  "工場見学・試作（T1）のご相談",
  "その他のお問い合わせ",
] as const;
