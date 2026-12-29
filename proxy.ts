import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_COOKIE, accessRequired, isTokenValid } from "@/lib/access";

export function proxy(request: NextRequest) {
  if (!accessRequired || isTokenValid(request.cookies.get(ACCESS_COOKIE)?.value)) return NextResponse.next();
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
