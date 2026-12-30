import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_HEADER } from "@/lib/i18n/config";
import { ACCESS_COOKIE, accessRequired, isTokenValid } from "@/lib/access";

export function proxy(request: NextRequest) {
  if (!accessRequired || isTokenValid(request.cookies.get(ACCESS_COOKIE)?.value)) {
    // Kalbos reikia tik 404 puslapiui: kitų puslapių kalba yra jų adrese.
    const headers = new Headers(request.headers);
    headers.set(LOCALE_HEADER, request.nextUrl.pathname);
    return NextResponse.next({ request: { headers } });
  }
  const url = request.nextUrl.clone();
  url.pathname = "/prieiga/";
  url.search = "";
  if (request.nextUrl.pathname !== "/lt/") url.searchParams.set("i", request.nextUrl.pathname);
  return NextResponse.redirect(url, 307);
}

// Netikrinama: prisijungimo puslapis, statiniai failai ir vaizdai.
export const config = {
  matcher: ["/((?!prieiga|api/prieiga|_next/|images/|robots.txt|favicon.ico|icon|apple-icon|logo-|og-).*)"],
};
