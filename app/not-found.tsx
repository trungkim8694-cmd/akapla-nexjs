import React from "react";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-24 md:py-32 bg-slate-50">
      <div className="max-w-xl mx-auto px-4 text-center space-y-6">
        <p className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-red-600">
          404 NOT FOUND
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          ページが見つかりませんでした
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          お探しのページは移動または削除された可能性があります。URLをご確認のうえ、トップページまたはお問い合わせページより目的の情報をお探しください。
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-blue-950 hover:bg-blue-900 text-white text-sm font-bold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>トップページへ戻る</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-sm font-bold transition-colors"
          >
            <Mail className="w-4 h-4 text-red-600" />
            <span>お問い合わせ</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
