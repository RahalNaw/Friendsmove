"use client";

import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/i18n";

export default function ContactQuoteLink() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <div className="rounded-2xl bg-white p-7 text-brand-dark">
      <h2 className="mb-3 font-display text-xl font-bold">{t.form.badgeLabel}</h2>
      <a
        href="https://app.friendsmove.de/web/public/vue-app/lead"
        className="inline-flex rounded-xl bg-brand-green px-6 py-3 font-semibold text-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        {t.nav.quote}
      </a>
    </div>
  );
}
