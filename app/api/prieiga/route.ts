import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_COOKIE, ACCESS_MAX_AGE, accessToken, isPasswordValid, safeReturnPath } from "@/lib/access";

export async function POST(request: NextRequest) {
  const form = await request.formData();
  const returnPath = safeReturnPath(form.get("i"));
  if (!isPasswordValid(String(form.get("password") ?? ""))) {
    // Lėtina slaptažodžio spėliojimą.
    await new Promise((resolve) => setTimeout(resolve, 800));
    const url = new URL("/prieiga/", request.url);
    url.searchParams.set("klaida", "1");
    url.searchParams.set("i", returnPath);
    return NextResponse.redirect(url, 303);
  }
  const response = NextResponse.redirect(new URL(returnPath, request.url), 303);
  response.cookies.set(ACCESS_COOKIE, accessToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production" && request.nextUrl.protocol === "https:",
    sameSite: "lax",
    path: "/",
    maxAge: ACCESS_MAX_AGE,
  });
  return response;
}
