import { NextRequest, NextResponse } from "next/server";
import { defaultLocale, locales } from "@/content/dictionary";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  );
  if (hasLocale) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-pathname", pathname);
    return NextResponse.next({ request: { headers: requestHeaders } });
  }
  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? `/${defaultLocale}` : `/${defaultLocale}${pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    // Path ber-locale tetap lewat proxy meski mengandung titik (mis. /id/foo.bar)
    // supaya header x-pathname tersedia untuk halaman 404.
    "/id/:path*",
    "/en/:path*",
    "/((?!_next|api|opengraph-image|icon\\.svg|.*\\..*).*)",
  ],
};
