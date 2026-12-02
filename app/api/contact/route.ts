import { NextResponse } from "next/server";
import {
  processContactInquiry,
  type ContactPayload,
} from "@/lib/contact-handler";

export async function GET() {
  return NextResponse.json({ status: "ok", endpoint: "/api/contact" });
}

export async function POST(req: Request) {
  try {
    const payload = (await req.json()) as ContactPayload;
    const result = await processContactInquiry(payload, {
      TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN,
      TELEGRAM_CHAT_ID: process.env.TELEGRAM_CHAT_ID,
      RESEND_API_KEY: process.env.RESEND_API_KEY,
      RESEND_FROM_EMAIL: process.env.RESEND_FROM_EMAIL,
      RESEND_REPLY_TO: process.env.RESEND_REPLY_TO,
      CONTACT_ADMIN_EMAIL: process.env.CONTACT_ADMIN_EMAIL,
      SEND_CUSTOMER_AUTO_REPLY: process.env.SEND_CUSTOMER_AUTO_REPLY,
      IS_LOCAL_DEV: process.env.NODE_ENV !== "production",
    });

    return NextResponse.json(result.body, { status: result.status });
  } catch (error) {
    console.error("Contact API Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "リクエストの処理中にエラーが発生しました。",
      },
      { status: 500 }
    );
  }
}
