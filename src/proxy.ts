import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, locales, type Locale } from "@/i18n/config";

function getPreferredLocale(request: NextRequest): Locale {
  const acceptLanguage = request.headers.get("accept-language");

  if (!acceptLanguage) {
    return defaultLocale;
  }

  const preferred = acceptLanguage
    .split(",")
    .map((part) => {
      const [tag, qValue] = part.trim().split(";q=");
      return {
        tag: tag.toLowerCase(),
        quality: qValue ? Number(qValue) : 1,
      };
    })
    .sort((a, b) => b.quality - a.quality);

  for (const { tag } of preferred) {
    const baseTag = tag.split("-")[0];

    if (isLocale(tag)) {
      return tag;
    }

    if (isLocale(baseTag)) {
      return baseTag;
    }
  }

  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const pathnameHasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );

  if (pathnameHasLocale) {
    return NextResponse.next();
  }

  const locale = getPreferredLocale(request);
  const normalizedPathname = pathname === "/" ? "/flight-sim" : pathname;
  const nextUrl = new URL(`/${locale}${normalizedPathname}`, request.url);

  return NextResponse.redirect(nextUrl);
}

export const config = {
  matcher: ["/((?!_next|.*\\..*).*)"],
};
