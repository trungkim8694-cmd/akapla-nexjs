# AKAPLA (https://www.aka-pla.com)

日越B2B製造・サプライチェーンパートナー **AKAPLA（TQC株式会社 運営）** の公式コーポレートサイト（Next.js 16 + Tailwind CSS v4 + Cloudflare Pages 構成）。

## ローカル開発

```bash
npm install
npm run dev
```

`http://localhost:3000` で確認できます。お問い合わせAPI (`/api/contact`) はローカルでは `app/api/contact/route.ts` が動作します。

## Cloudflare Pages ビルド

```bash
npm run build:cf
```

- **Build command:** `npm run build:cf`
- **Build output directory:** `out`
- **Functions:** `functions/api/contact.ts` が自動的に `/api/contact` としてデプロイされます。

### 必要な環境変数（Cloudflare Pages Settings > Environment variables）

- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL` (例: `AKAPLA <info@aka-pla.com>`)
- `RESEND_REPLY_TO` (例: `info@aka-pla.com`)
- `CONTACT_ADMIN_EMAIL` (例: `info@aka-pla.com` — 任意、管理者控えメール送付先)
