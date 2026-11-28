"use client";

import { useLanguage } from "@/context/LanguageContext";
import { trackEvent } from "@/lib/analytics";
import { translations } from "@/lib/i18n";
import { LEAD_URL } from "@/lib/seo";

type QuoteFormProps = {
  compact?: boolean;
  embedded?: boolean;
  dark?: boolean;
};

export default function QuoteForm({ compact, embedded, dark }: QuoteFormProps) {
  const { lang } = useLanguage();
  const t = translations[lang];
  const padding = embedded ? "" : compact ? "p-5" : "p-7";
  const colors = dark ? "bg-slate-900 text-white" : "bg-white text-brand-dark";

  return (
    <div className={`rounded-2xl ${padding} ${colors}`}>
      <h3 className="mb-3 font-display text-xl font-bold">{t.form.badgeLabel}</h3>
      <a
        href={LEAD_URL}
        onClick={() => trackEvent("contact_cta_click", { location: "quote_form" })}
        className="inline-flex rounded-xl bg-brand-green px-6 py-3 font-semibold text-brand-dark focus-visible:outline focus-visible:outline-offset-2"
      >
        {t.nav.quote}
      </a>
    </div>
  );
}
