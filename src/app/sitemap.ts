import type { MetadataRoute } from "next";
import { localizedSlugs, locales, type Locale } from "@/content/dictionary";
import { caseSlugs } from "@/content/cases";
import { siteUrl } from "@/lib/metadata";

const base = siteUrl;

/** Ubah tanggal ini setiap kali isi situs berubah; jangan pakai waktu build. */
const contentUpdated = new Date("2026-10-16");

/** Satu entri halaman untuk tiap locale, dengan pasangan URL antar bahasa. */
function localizedEntries(
  pathFor: (locale: Locale) => string,
  priority: (locale: Locale) => number
): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: `${base}${pathFor(locale)}`,
    lastModified: contentUpdated,
    changeFrequency: "monthly",
    priority: priority(locale),
    alternates: {
      languages: Object.fromEntries(
        locales.map((other) => [other, `${base}${pathFor(other)}`])
      ),
    },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...localizedEntries((locale) => `/${locale}`, (locale) => (locale === "id" ? 1 : 0.9)),
    ...localizedEntries(
      (locale) => `/${locale}/${localizedSlugs[locale].archive}`,
      () => 0.8
    ),
    ...caseSlugs.flatMap((slug) =>
      localizedEntries(
        (locale) => `/${locale}/${localizedSlugs[locale].archive}/${slug}`,
        () => 0.7
      )
    ),
  ];
}
