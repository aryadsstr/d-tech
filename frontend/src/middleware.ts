import { NextResponse, type NextRequest } from "next/server";

/**
 * Bahasa Inggris tanpa awalan URL ("/", "/projects/x"), Bahasa Indonesia di "/id/...".
 * Path tanpa awalan bahasa ditulis ulang (bukan redirect) ke segmen app/[lang] = "en".
 * Header `x-locale` dipakai halaman 404 (tidak menerima params).
 */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const match = pathname.match(/^\/(en|id)(?=\/|$)/);
  const headers = new Headers(req.headers);
  headers.set("x-locale", match ? match[1] : "en");

  if (match) return NextResponse.next({ request: { headers } });

  const url = req.nextUrl.clone();
  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url, { request: { headers } });
}

export const config = {
  // Lewati API, aset Next, dan berkas statis (robots.txt, sitemap.xml, icon.png, favicon.ico, ...).
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
