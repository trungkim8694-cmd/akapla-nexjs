import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site-data";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
}

export default function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: PageHeaderProps) {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      ...(item.href
        ? { item: item.href === "/" ? SITE_URL : `${SITE_URL}${item.href}` }
        : {}),
    })),
  };

  return (
    <section className="bg-slate-900 text-white border-b border-slate-800 relative overflow-hidden">
      <JsonLd data={breadcrumbJsonLd} />
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(220, 38, 38, 0.45), transparent 45%), radial-gradient(circle at 15% 80%, rgba(37, 99, 235, 0.45), transparent 50%)",
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 relative z-10">
        <nav aria-label="パンくずリスト" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <li key={crumb.label} className="inline-flex items-center gap-1.5">
                  {index > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-600" />}
                  {crumb.href && !isLast ? (
                    <Link
                      href={crumb.href}
                      className="hover:text-white transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-slate-200 font-medium">{crumb.label}</span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-400 mb-3">
          {eyebrow}
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight max-w-4xl jp-keep-phrase">
          {title}
        </h1>
        <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
          {description}
        </p>
      </div>
    </section>
  );
}
