import { NextResponse, type NextRequest } from "next/server";

import { getLegacyCatalogItemPath } from "@/site/routes";

const legacyRedirects = new Map([
  ["/index.php", "/"],
  ["/catalog/dom-iz-gazobetona-card", "/catalog/category/doma-iz-gazobetona"],
  ["/catalog/dom-iz-gazobetona-ohta", "/catalog/category/doma-iz-gazobetona"],
  ["/catalog/dom-s-terrasoj", "/catalog"],
  ["/catalog/karkasnyj-dom-card", "/catalog/category/karkasnye-doma"],
  ["/catalog/klassicheskij-dom", "/catalog/category/kamennye-doma"],
  ["/catalog/otdelka-kommercheskogo-pomeshcheniya-card", "/services/otdelka-kommercheskogo-pomeshcheniya"],
  ["/catalog/remont-kvartir-card", "/services/remont-kvartir"],
  ["/catalog/sovremennyj-dom", "/catalog"],
  ["/privacy-policy", "/privacy"],
  ["/politika-konfidencialnosti", "/privacy"],
  ["/services/dom-iz-gazobetona", "/services/stroitelstvo-zagorodnyh-domov"],
  ["/services/ipoteka-na-stroitelstvo-doma", "/mortgage"],
  ["/services/landshaftnij-dizayn", "/services/landshaftnyy-dizayn"],
]);

const legacySitemapRedirects = new Set([
  "/page-sitemap.xml",
  "/post-sitemap.xml",
  "/sitemap_index.xml",
  "/wp-sitemap.xml",
]);

const legacyGoneExact = new Set([
  "/catalog/category/bani-i-sauny",
  "/catalog/category/dachnye-doma",
  "/catalog/category/doma-iz-brusa",
  "/catalog/category/modulnye-doma",
  "/catalog/dom-iz-brusa-card",
  "/catalog/modulnij-dom",
  "/catalog/odnoetazhnyj-dom",
  "/comments",
  "/comments/feed",
  "/feed",
  "/hello-world",
  "/home",
  "/home.html",
  "/license.txt",
  "/nothing-found",
  "/readme.html",
  "/sample-page",
  "/wp-comments-post.php",
  "/wp-login.php",
  "/xmlrpc.php",
]);

const legacyGonePrefixes = [
  "/author/",
  "/category/",
  "/home/",
  "/portfolio-category/",
  "/project-category/",
  "/service-category/",
  "/tag/",
  "/wp-admin",
  "/wp-content",
  "/wp-includes",
  "/wp-json",
];

const legacyQueryParams = ["attachment_id", "p", "page_id", "preview", "s"];
const publicHtmlCacheControl =
  "public, max-age=0, s-maxage=600, stale-while-revalidate=3600";

function isPublicHtmlRequest(request: NextRequest, pathname: string) {
  const method = request.method.toUpperCase();

  return (
    (method === "GET" || method === "HEAD") &&
    !pathname.startsWith("/admin") &&
    !pathname.startsWith("/client") &&
    !/\.[a-z0-9]{2,8}$/i.test(pathname)
  );
}

function nextPublicResponse(request: NextRequest, pathname: string) {
  const response = NextResponse.next();

  if (isPublicHtmlRequest(request, pathname)) {
    response.headers.set("Cache-Control", publicHtmlCacheControl);
  }

  return response;
}

function isLegacyDateArchive(pathname: string) {
  return /^\/20\d{2}\/\d{2}(?:\/\d{2})?(?:\/|$)/.test(pathname);
}

function isLegacyGonePath(pathname: string) {
  return (
    legacyGoneExact.has(pathname) ||
    legacyGonePrefixes.some((prefix) => pathname === prefix.slice(0, -1) || pathname.startsWith(prefix)) ||
    isLegacyDateArchive(pathname)
  );
}

function goneResponse() {
  return new NextResponse(
    "<!doctype html><html lang=\"ru\"><head><meta charset=\"utf-8\"><meta name=\"robots\" content=\"noindex,nofollow\"><title>410 Gone</title></head><body>Gone</body></html>",
    {
      headers: {
        "Cache-Control": "public, max-age=3600",
        "Content-Type": "text/html; charset=utf-8",
        "X-Robots-Tag": "noindex, nofollow, noarchive",
      },
      status: 410,
    },
  );
}

function permanentRedirect(request: NextRequest, pathname: string) {
  const url = request.nextUrl.clone();
  url.hostname = "adamant-stroy.com";
  url.port = "";
  url.pathname = pathname;
  url.protocol = "https:";
  url.search = "";

  return NextResponse.redirect(url, 301);
}

export function proxy(request: NextRequest) {
  const { nextUrl } = request;
  const pathname = nextUrl.pathname.toLowerCase();
  const normalizedPathname =
    pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  // TEMPORARY: client account login disabled. Remove this block to re-enable.
  if (normalizedPathname === "/client" || normalizedPathname.startsWith("/client/")) {
    return NextResponse.redirect(new URL("/", request.url), 307);
  }
  if (normalizedPathname === "/api/client-login") {
    return NextResponse.json({ error: "Вход в личный кабинет временно отключён" }, { status: 503 });
  }

  // TEMPORARY: lead capture disabled. Remove this block to re-enable.
  const blockedLeadPaths = ["/api/request-with-photos", "/api/chat/send"];
  if (
    request.method === "POST" &&
    (blockedLeadPaths.includes(normalizedPathname) ||
      (normalizedPathname === "/api/requests" && !request.cookies.has("payload-token")))
  ) {
    return NextResponse.json({ error: "Приём заявок временно отключён" }, { status: 503 });
  }

  const hostname =
    request.headers.get("host")?.split(":")[0].toLowerCase() ||
    nextUrl.hostname.toLowerCase();

  if (pathname.startsWith("/_next") || pathname.startsWith("/api")) {
    if (hostname === "www.adamant-stroy.com") {
      const url = nextUrl.clone();
      url.hostname = "adamant-stroy.com";
      url.port = "";
      url.protocol = "https:";

      return NextResponse.redirect(url, 301);
    }

    return NextResponse.next();
  }

  if (legacyRedirects.has(normalizedPathname)) {
    return permanentRedirect(
      request,
      legacyRedirects.get(normalizedPathname) || "/",
    );
  }

  if (normalizedPathname === "/catalog-item") {
    const slug = nextUrl.searchParams.get("slug");
    const itemPath = getLegacyCatalogItemPath(nextUrl.searchParams.get("item"));

    return permanentRedirect(
      request,
      slug ? `/catalog/${encodeURIComponent(slug)}` : itemPath || "/catalog",
    );
  }

  if (legacySitemapRedirects.has(normalizedPathname)) {
    return permanentRedirect(request, "/sitemap.xml");
  }

  if (isLegacyGonePath(normalizedPathname)) {
    return goneResponse();
  }

  if (pathname !== normalizedPathname) {
    return permanentRedirect(request, normalizedPathname);
  }

  if (
    normalizedPathname === "/" &&
    legacyQueryParams.some((param) => nextUrl.searchParams.has(param))
  ) {
    return permanentRedirect(request, "/");
  }

  if (hostname === "www.adamant-stroy.com") {
    const url = nextUrl.clone();
    url.hostname = "adamant-stroy.com";
    url.port = "";
    url.protocol = "https:";

    return NextResponse.redirect(url, 301);
  }

  return nextPublicResponse(request, normalizedPathname);
}
