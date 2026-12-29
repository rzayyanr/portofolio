import type { Metadata } from "next";
import { headers } from "next/headers";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { isLocale, type Locale } from "@/content/dictionary";
import { buildNotFoundMetadata } from "@/lib/metadata";
import { publicSans } from "@/lib/fonts";
import PaperBackground from "@/components/PaperBackground";
import Navbar from "@/components/Navbar";
import NotFound from "@/components/NotFound";
import Footer from "@/components/Footer";

/** Baca locale dan sisa path dari header yang dipasang proxy di request ini. */
async function requestLocalePath(): Promise<{ locale: Locale; path: string }> {
  const requestHeaders = await headers();
  const segments = (requestHeaders.get("x-pathname") ?? "").split("/").filter(Boolean);
  const first = segments[0] ?? "";
  const locale: Locale = isLocale(first) ? first : "id";
  const path = segments.length > 1 ? `/${segments.slice(1).join("/")}` : "";
  return { locale, path };
}

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await requestLocalePath();
  return buildNotFoundMetadata(locale);
}

/**
 * Halaman 404 global. Karena root layout berada di segmen dinamis [locale],
 * halaman ini menjadi dokumen HTML lengkap sendiri supaya metadata dan bahasa
 * tetap benar untuk URL apa pun yang tidak ditemukan.
 */
export default async function GlobalNotFound() {
  const { locale, path } = await requestLocalePath();
  return (
    <html lang={locale} className={publicSans.variable} suppressHydrationWarning>
      <body>
        <Script id="js-flag" strategy="beforeInteractive">
          {"document.documentElement.classList.add('js')"}
        </Script>
        <PaperBackground />
        <Navbar locale={locale} path={path} />
        <main id="main-content" tabIndex={-1}>
          <NotFound locale={locale} />
        </main>
        <Footer locale={locale} />
        {process.env.NEXT_PUBLIC_VERCEL_ENV ? <Analytics /> : null}
      </body>
    </html>
  );
}
