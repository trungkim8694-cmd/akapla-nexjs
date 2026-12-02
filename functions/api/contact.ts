import {
  processContactInquiry,
  type ContactPayload,
} from "../../lib/contact-handler";

interface Env {
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
  RESEND_REPLY_TO?: string;
  CONTACT_ADMIN_EMAIL?: string;
  SEND_CUSTOMER_AUTO_REPLY?: string;
}

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export const onRequest: PagesFunction<Env> = async (context) => {
  const { request, env } = context;

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  if (request.method === "GET") {
    return new Response(
      JSON.stringify({ status: "ok", endpoint: "/api/contact" }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...CORS_HEADERS,
        },
      }
    );
  }

  if (request.method !== "POST") {
    return new Response(
      JSON.stringify({ success: false, error: "Method not allowed" }),
      {
        status: 405,
        headers: {
          "Content-Type": "application/json",
          ...CORS_HEADERS,
        },
      }
    );
  }

  try {
    const payload = (await request.json()) as ContactPayload;
    const result = await processContactInquiry(payload, {
      TELEGRAM_BOT_TOKEN: env.TELEGRAM_BOT_TOKEN,
      TELEGRAM_CHAT_ID: env.TELEGRAM_CHAT_ID,
      RESEND_API_KEY: env.RESEND_API_KEY,
      RESEND_FROM_EMAIL: env.RESEND_FROM_EMAIL,
      RESEND_REPLY_TO: env.RESEND_REPLY_TO,
      CONTACT_ADMIN_EMAIL: env.CONTACT_ADMIN_EMAIL,
      SEND_CUSTOMER_AUTO_REPLY: env.SEND_CUSTOMER_AUTO_REPLY,
      IS_LOCAL_DEV: false,
    });

    return new Response(JSON.stringify(result.body), {
      status: result.status,
      headers: {
        "Content-Type": "application/json",
        ...CORS_HEADERS,
      },
    });
  } catch (err) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    console.error("Cloudflare Function Contact Error:", errorMsg);
    return new Response(
      JSON.stringify({
        success: false,
        error: "送信処理中にエラーが発生しました。",
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
          ...CORS_HEADERS,
        },
      }
    );
  }
};
