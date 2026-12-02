export interface ContactPayload {
  companyName?: string;
  contactName?: string;
  email?: string;
  phone?: string;
  category?: string;
  message?: string;
  website?: string;
}

export interface ContactEnv {
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
  RESEND_REPLY_TO?: string;
  CONTACT_ADMIN_EMAIL?: string;
  SEND_CUSTOMER_AUTO_REPLY?: string;
  IS_LOCAL_DEV?: boolean;
}

export interface ContactResult {
  status: number;
  body: {
    success: boolean;
    error?: string;
    mode?: string;
  };
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildCustomerConfirmationHtml(data: {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  category: string;
  message: string;
}): string {
  const safeCompany = escapeHtml(data.companyName);
  const safeName = escapeHtml(data.contactName);
  const safeEmail = escapeHtml(data.email);
  const safePhone = escapeHtml(data.phone || "未入力");
  const safeCategory = escapeHtml(data.category);
  const safeMessage = escapeHtml(data.message).replace(/\n/g, "<br />");

  return `
    <div style="font-family: 'Hiragino Kaku Gothic ProN', 'Yu Gothic', 'Meiryo', sans-serif; color: #0f172a; line-height: 1.7; max-width: 640px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 10px; overflow: hidden;">
      <div style="background-color: #0f2657; color: #ffffff; padding: 24px 28px;">
        <p style="margin: 0; font-size: 12px; letter-spacing: 0.14em; color: #f87171; font-weight: bold;">AKAPLA｜日越B2B製造パートナー</p>
        <h1 style="margin: 8px 0 0; font-size: 20px; font-weight: 700;">お問い合わせ受付のご確認</h1>
      </div>

      <div style="padding: 28px;">
        <p style="margin-top: 0;">${safeCompany}<br />${safeName} 様</p>

        <p>この度は、AKAPLA（運営：TQC株式会社）へお問い合わせいただき、誠にありがとうございます。<br />
        以下の内容にてお問い合わせを承りました。内容を確認のうえ、日本語担当より順次ご連絡いたします。</p>

        <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 18px 20px; margin: 22px 0; font-size: 14px;">
          <p style="margin: 0 0 8px;"><strong>貴社名：</strong>${safeCompany}</p>
          <p style="margin: 0 0 8px;"><strong>ご担当者様名：</strong>${safeName}</p>
          <p style="margin: 0 0 8px;"><strong>メールアドレス：</strong>${safeEmail}</p>
          <p style="margin: 0 0 8px;"><strong>お電話番号：</strong>${safePhone}</p>
          <p style="margin: 0 0 8px;"><strong>ご相談種別：</strong>${safeCategory}</p>
          <p style="margin: 12px 0 0;"><strong>お問い合わせ内容：</strong><br />${safeMessage}</p>
        </div>

        <p style="font-size: 13px; color: #475569;">
          ※図面や仕様書をお持ちの場合は、担当者からの返信メールにて秘密保持契約（NDA）締結のうえ安全にご共有いただけます。<br />
          ※本メールはお問い合わせ受付の自動返信メールです。心当たりがない場合はお手数ですが下記窓口までご連絡ください。
        </p>

        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;" />

        <div style="font-size: 12px; color: #475569; line-height: 1.7;">
          <p style="margin: 0; font-weight: bold; color: #0f172a;">AKAPLA（運営会社：TQC株式会社）</p>
          <p style="margin: 4px 0 0;">
            日本窓口：〒171-0022 東京都豊島区南池袋二丁目33-6 佐藤ビルディング3F（TEL：03-6907-1219）<br />
            ベトナム工場：Thôn Hà Trì, Xã Vĩnh Tường, Tỉnh Phú Thọ, Việt Nam（日本語担当：+84 (0) 915-228-612）<br />
            Email：info@aka-pla.com ｜ Web：https://www.aka-pla.com
          </p>
        </div>
      </div>
    </div>
  `.trim();
}

function buildAdminEmailHtml(data: {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  category: string;
  message: string;
}): string {
  const safeCompany = escapeHtml(data.companyName);
  const safeName = escapeHtml(data.contactName);
  const safeEmail = escapeHtml(data.email);
  const safePhone = escapeHtml(data.phone || "未入力");
  const safeCategory = escapeHtml(data.category);
  const safeMessage = escapeHtml(data.message).replace(/\n/g, "<br />");

  return `
    <div style="font-family: sans-serif; line-height: 1.6; max-width: 640px;">
      <h2 style="color: #0f2657;">【AKAPLA Webサイト】新規お問い合わせ</h2>
      <p><strong>貴社名：</strong>${safeCompany}</p>
      <p><strong>ご担当者様名：</strong>${safeName}</p>
      <p><strong>メールアドレス：</strong>${safeEmail}</p>
      <p><strong>お電話番号：</strong>${safePhone}</p>
      <p><strong>ご相談種別：</strong>${safeCategory}</p>
      <p><strong>お問い合わせ内容：</strong><br />${safeMessage}</p>
    </div>
  `.trim();
}

export async function processContactInquiry(
  payload: ContactPayload,
  env: ContactEnv
): Promise<ContactResult> {
  // Silent honeypot trap for spam bots
  if (payload.website && payload.website.trim().length > 0) {
    return { status: 200, body: { success: true } };
  }

  const companyName = (payload.companyName ?? "").trim();
  const contactName = (payload.contactName ?? "").trim();
  const email = (payload.email ?? "").trim();
  const phone = (payload.phone ?? "").trim();
  const category = (payload.category ?? "").trim() || "その他のお問い合わせ";
  const message = (payload.message ?? "").trim();

  if (!companyName || !contactName || !email || !message) {
    return {
      status: 400,
      body: {
        success: false,
        error: "必須項目（貴社名・ご担当者様名・メールアドレス・お問い合わせ内容）をご入力ください。",
      },
    };
  }

  if (!EMAIL_REGEX.test(email)) {
    return {
      status: 400,
      body: {
        success: false,
        error: "正しいメールアドレス形式をご入力ください。",
      },
    };
  }

  if (message.length > 5000 || companyName.length > 200 || contactName.length > 200) {
    return {
      status: 400,
      body: {
        success: false,
        error: "入力文字数が上限を超えています。",
      },
    };
  }

  const hasTelegram = Boolean(env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID);
  const hasResend = Boolean(env.RESEND_API_KEY);

  if (!hasTelegram && !hasResend) {
    if (env.IS_LOCAL_DEV) {
      console.info("[AKAPLA Contact Dry-Run]", {
        companyName,
        contactName,
        email,
        phone,
        category,
        message,
      });
      return { status: 200, body: { success: true, mode: "dry-run" } };
    }
    return {
      status: 500,
      body: {
        success: false,
        error: "送信設定が完了しておりません。直接 info@aka-pla.com までご連絡ください。",
      },
    };
  }

  const errors: string[] = [];

  // 1. Send Telegram Bot Notification
  if (hasTelegram) {
    const telegramText = [
      "<b>🔔 【AKAPLA】新規B2Bお問い合わせ</b>",
      "",
      `<b>🏢 貴社名：</b>${escapeHtml(companyName)}`,
      `<b>👤 ご担当者様：</b>${escapeHtml(contactName)}`,
      `<b>📧 メール：</b>${escapeHtml(email)}`,
      `<b>📞 電話番号：</b>${escapeHtml(phone || "未入力")}`,
      `<b>📂 ご相談種別：</b>${escapeHtml(category)}`,
      `<b>📝 内容：</b>\n${escapeHtml(message)}`,
    ].join("\n");

    try {
      const tgRes = await fetch(
        `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: env.TELEGRAM_CHAT_ID,
            text: telegramText,
            parse_mode: "HTML",
            disable_web_page_preview: true,
          }),
        }
      );

      if (!tgRes.ok) {
        const tgErr = await tgRes.text();
        errors.push(`Telegram error (${tgRes.status}): ${tgErr.slice(0, 200)}`);
      }
    } catch (err) {
      errors.push(`Telegram fetch failed: ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  // 2. Send Inquiry Email via Resend API (Admin inbox by default; customer auto-reply opt-in via SEND_CUSTOMER_AUTO_REPLY=true)
  if (hasResend) {
    const fromEmail = env.RESEND_FROM_EMAIL || "AKAPLA <info@aka-pla.com>";
    const adminEmail = env.CONTACT_ADMIN_EMAIL || "info@aka-pla.com";
    const replyTo = env.RESEND_REPLY_TO || "info@aka-pla.com";
    const sendCustomerAutoReply = env.SEND_CUSTOMER_AUTO_REPLY === "true";

    try {
      const adminRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [adminEmail],
          reply_to: email,
          subject: `【AKAPLAお問い合わせ】${companyName} ${contactName}様（${category}）`,
          html: buildAdminEmailHtml({
            companyName,
            contactName,
            email,
            phone,
            category,
            message,
          }),
        }),
      });

      if (!adminRes.ok) {
        const adminErr = await adminRes.text();
        errors.push(`Resend admin email error (${adminRes.status}): ${adminErr.slice(0, 200)}`);
      }

      if (sendCustomerAutoReply) {
        const resendRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${env.RESEND_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [email],
            reply_to: replyTo,
            subject: "【AKAPLA】お問い合わせを受け付けました",
            html: buildCustomerConfirmationHtml({
              companyName,
              contactName,
              email,
              phone,
              category,
              message,
            }),
          }),
        });

        if (!resendRes.ok) {
          const resendErr = await resendRes.text();
          console.error("Resend customer auto-reply error:", resendErr.slice(0, 200));
        }
      }
    } catch (err) {
      errors.push(`Resend fetch failed: ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  // Succeed if at least one primary delivery channel succeeded
  const totalChannels = (hasTelegram ? 1 : 0) + (hasResend ? 1 : 0);
  if (errors.length >= totalChannels) {
    console.error("Contact delivery failed:", errors);
    return {
      status: 502,
      body: {
        success: false,
        error: "送信処理で一時的なエラーが発生しました。お手数ですが info@aka-pla.com まで直接ご連絡ください。",
      },
    };
  }

  if (errors.length > 0) {
    console.warn("Contact partial delivery warning:", errors);
  }

  return { status: 200, body: { success: true } };
}
