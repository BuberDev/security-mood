import { NextResponse, type NextRequest } from "next/server";

import {
  TRACKING_COOKIES,
  TRACKING_COOKIE_MAX_AGE,
  sanitizeTrackingValue,
} from "@/lib/tracking";
import { defaultLocale, isLocale, localeCookieName, type Locale } from "@/lib/i18n/config";
import { getLocaleFromPathname, stripLocaleFromPathname } from "@/lib/i18n/path";

const REDIRECT_HOSTS = new Set([
  "securitymood.pl",
  "www.securitymood.pl",
  "www.securitymood.com",
]);

const trackingCookieOptions = {
  httpOnly: false,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  maxAge: TRACKING_COOKIE_MAX_AGE,
  path: "/",
};

export function proxy(request: NextRequest) {
  const host = (request.headers.get("host") ?? "").toLowerCase().split(":")[0];
  if (REDIRECT_HOSTS.has(host)) {
    const pathname = request.nextUrl.pathname === "/" ? "/en" : request.nextUrl.pathname;
    const target = new URL(pathname + request.nextUrl.search, "https://securitymood.com");
    return NextResponse.redirect(target, 308);
  }

  const { pathname } = request.nextUrl;
  const pathnameLocale = getLocaleFromPathname(pathname);
  const isNonLocalizedRoute =
    pathname.startsWith("/api/") || pathname.startsWith("/go/") || pathname.startsWith("/pin/");

  let response: NextResponse;

  if (!pathnameLocale && isUnknownLanguagePrefix(pathname)) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-security-mood-locale", defaultLocale);
    response = NextResponse.next({ request: { headers: requestHeaders } });
  } else if (!pathnameLocale && !isNonLocalizedRoute) {
    const cookieLocale = request.cookies.get(localeCookieName)?.value;
    const locale = isLocale(cookieLocale)
      ? cookieLocale
      : getPreferredLocale(request.headers.get("accept-language"));
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = pathname === "/" ? "/" + locale : "/" + locale + pathname;

    // Keep 307 on root "/" so browsers/proxies never permanently cache a locale-dependent redirect.
    // For legacy non-localized deep paths, return 308 when redirecting to defaultLocale ("en")
    // (including Googlebot, which sends no Accept-Language) so search engines permanently consolidate
    // old non-localized URLs onto the canonical localized path.
    const status = pathname !== "/" && locale === defaultLocale ? 308 : 307;
    response = NextResponse.redirect(redirectUrl, status);
    response.headers.append("Vary", "Accept-Language, Cookie");
  } else {
    const locale = pathnameLocale ?? defaultLocale;
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-security-mood-locale", locale);

    if (pathnameLocale) {
      const rewriteUrl = request.nextUrl.clone();
      rewriteUrl.pathname = stripLocaleFromPathname(pathname);
      response = NextResponse.rewrite(rewriteUrl, { request: { headers: requestHeaders } });
    } else {
      response = NextResponse.next({ request: { headers: requestHeaders } });
    }
  }

  const source = sanitizeTrackingValue(
    request.nextUrl.searchParams.get("utm_source") ?? request.nextUrl.searchParams.get("source"),
    40
  );
  const campaign = sanitizeTrackingValue(
    request.nextUrl.searchParams.get("utm_campaign") ??
      request.nextUrl.searchParams.get("campaign"),
    60
  );
  const pinId = sanitizeTrackingValue(
    request.nextUrl.searchParams.get("pin_id") ?? request.nextUrl.searchParams.get("pin"),
    80
  );

  if (source) {
    response.cookies.set(TRACKING_COOKIES.source, source, trackingCookieOptions);
  }

  if (campaign) {
    response.cookies.set(TRACKING_COOKIES.campaign, campaign, trackingCookieOptions);
  }

  if (pinId) {
    response.cookies.set(TRACKING_COOKIES.pinId, pinId, trackingCookieOptions);
  }

  return response;
}

function isUnknownLanguagePrefix(pathname: string) {
  const firstSegment = pathname.split("/")[1]?.toLowerCase() ?? "";
  return /^[a-z]{2}$/.test(firstSegment) && !isLocale(firstSegment) && firstSegment !== "go";
}

function getPreferredLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return defaultLocale;

  const requestedLanguages = acceptLanguage
    .split(",")
    .map((entry) => {
      const [language, quality = "q=1"] = entry.trim().split(";");
      return {
        language: language.toLowerCase().split("-")[0],
        quality: Number.parseFloat(quality.replace("q=", "")) || 0,
      };
    })
    .sort((a, b) => b.quality - a.quality);

  const match = requestedLanguages.find(({ language }) => isLocale(language));
  return match && isLocale(match.language) ? match.language : defaultLocale;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
