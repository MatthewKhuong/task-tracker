import { NextRequest, NextResponse } from "next/server";
import { decrypt } from "@/lib/session";

const protectedRoutes = ["/dashboard"];
const publicRoutes = [
  "/auth/sign-in",
  "/auth/sign-up",
  "/auth/forgot-password",
  "/auth/reset-password",
];

export default async function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const isProtectedRoute = protectedRoutes.some((r) => path.startsWith(r));
  const isPublicRoute = publicRoutes.some((r) => path.startsWith(r));

  const sessionCookie = req.cookies.get("session")?.value;
  const payload = sessionCookie ? await decrypt(sessionCookie) : null;

  if (isProtectedRoute && !payload?.userId) {
    const url = new URL("/auth/sign-in", req.nextUrl);
    url.searchParams.set("redirect", path);
    return NextResponse.redirect(url);
  }

  if (isPublicRoute && payload?.userId) {
    return NextResponse.redirect(new URL("/dashboard", req.nextUrl));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
