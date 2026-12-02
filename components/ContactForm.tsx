"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, AlertCircle, Send, Loader2 } from "lucide-react";
import { CONTACT_CATEGORIES } from "@/lib/site-data";

interface FormState {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  category: string;
  message: string;
  privacyAccepted: boolean;
  website: string; // Honeypot field for spam protection
}

const INITIAL_STATE: FormState = {
  companyName: "",
  contactName: "",
  email: "",
  phone: "",
  category: CONTACT_CATEGORIES[0],
  message: "",
  privacyAccepted: false,
  website: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;
    const nextValue =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setForm((prev) => ({ ...prev, [name]: nextValue }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName: form.companyName.trim(),
          contactName: form.contactName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          category: form.category,
          message: form.message.trim(),
          website: form.website,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        error?: string;
      };

      if (!response.ok || !data.success) {
        throw new Error(
          data.error ||
            "送信に失敗しました。お手数ですが時間をおいて再度お試しいただくか、直接メールにてご連絡ください。"
        );
      }

      setStatus("success");
      setForm(INITIAL_STATE);
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "送信中に予期しないエラーが発生しました。"
      );
    }
  };

  if (status === "success") {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 sm:p-10 text-center space-y-4">
        <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900">
          お問い合わせを受け付けました
        </h2>
        <p className="text-sm text-slate-700 leading-relaxed max-w-lg mx-auto">
          お問い合わせいただき誠にありがとうございます。ご入力いただいたメールアドレス宛に受付確認メールをお送りいたしました。内容を確認のうえ、日本語担当より順次ご連絡いたします。
        </p>
        <div className="pt-3">
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-bold transition-colors"
          >
            別のお問い合わせを送る
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 md:p-10 shadow-xs space-y-6"
      noValidate={false}
    >
      <div className="border-b border-slate-100 pb-4">
        <h2 className="text-xl font-extrabold text-slate-900">
          お問い合わせフォーム
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          初回のご相談では図面の添付は不要です。まずはお気軽に概要をお知らせください。
        </p>
      </div>

      {/* Honeypot field (hidden from human users) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={handleChange}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="companyName"
            className="flex items-center gap-2 text-xs font-bold text-slate-800 mb-2"
          >
            <span>貴社名・団体名</span>
            <span className="px-1.5 py-0.5 text-[10px] rounded bg-red-100 text-red-700 font-bold">
              必須
            </span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            required
            autoComplete="organization"
            placeholder="例：株式会社〇〇製作所"
            value={form.companyName}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-800 focus:ring-2 focus:ring-blue-100 outline-none transition"
          />
        </div>

        <div>
          <label
            htmlFor="contactName"
            className="flex items-center gap-2 text-xs font-bold text-slate-800 mb-2"
          >
            <span>ご担当者様名</span>
            <span className="px-1.5 py-0.5 text-[10px] rounded bg-red-100 text-red-700 font-bold">
              必須
            </span>
          </label>
          <input
            id="contactName"
            name="contactName"
            type="text"
            required
            autoComplete="name"
            placeholder="例：山田 太郎"
            value={form.contactName}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-800 focus:ring-2 focus:ring-blue-100 outline-none transition"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="email"
            className="flex items-center gap-2 text-xs font-bold text-slate-800 mb-2"
          >
            <span>メールアドレス</span>
            <span className="px-1.5 py-0.5 text-[10px] rounded bg-red-100 text-red-700 font-bold">
              必須
            </span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="example@company.co.jp"
            value={form.email}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-800 focus:ring-2 focus:ring-blue-100 outline-none transition"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="flex items-center gap-2 text-xs font-bold text-slate-800 mb-2"
          >
            <span>お電話番号</span>
            <span className="px-1.5 py-0.5 text-[10px] rounded bg-slate-100 text-slate-600 font-medium">
              任意
            </span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="例：03-1234-5678"
            value={form.phone}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-800 focus:ring-2 focus:ring-blue-100 outline-none transition"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="category"
          className="flex items-center gap-2 text-xs font-bold text-slate-800 mb-2"
        >
          <span>ご相談種別</span>
          <span className="px-1.5 py-0.5 text-[10px] rounded bg-red-100 text-red-700 font-bold">
            必須
          </span>
        </label>
        <select
          id="category"
          name="category"
          required
          value={form.category}
          onChange={handleChange}
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-blue-800 focus:ring-2 focus:ring-blue-100 outline-none transition"
        >
          {CONTACT_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="message"
          className="flex items-center gap-2 text-xs font-bold text-slate-800 mb-2"
        >
          <span>お問い合わせ内容</span>
          <span className="px-1.5 py-0.5 text-[10px] rounded bg-red-100 text-red-700 font-bold">
            必須
          </span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder="対象部品の概要、想定数量（少ロット試作・量産）、ご希望時期、工場見学のご希望などをご記入ください。"
          value={form.message}
          onChange={handleChange}
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-800 focus:ring-2 focus:ring-blue-100 outline-none transition"
        />
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
        <label
          htmlFor="privacyAccepted"
          className="flex items-start gap-3 cursor-pointer text-xs sm:text-sm text-slate-700"
        >
          <input
            id="privacyAccepted"
            name="privacyAccepted"
            type="checkbox"
            required
            checked={form.privacyAccepted}
            onChange={handleChange}
            className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-900 focus:ring-blue-800"
          />
          <span>
            <Link
              href="/privacy"
              target="_blank"
              className="text-blue-800 font-bold underline hover:text-red-600"
            >
              プライバシーポリシーおよび秘密保持（NDA）方針
            </Link>
            に同意のうえ送信します。
          </span>
        </label>
      </div>

      {status === "error" && errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-800 rounded-xl p-4 text-xs sm:text-sm"
        >
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 disabled:bg-slate-400 text-white font-bold text-sm sm:text-base py-4 rounded-xl shadow-sm transition-colors cursor-pointer disabled:cursor-not-allowed"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>送信中...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>この内容で送信する</span>
          </>
        )}
      </button>
    </form>
  );
}
