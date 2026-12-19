import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

const PUBLIC_ROUTES = [
  "/",
  "/sign-in",
  "/sign-up",
  "/pricing",
  "/contact",
  "/privacy",
  "/terms",
  "/security",
  "/for-clinics",
];

function redirectToLogin(req: NextRequest) {
  const loginUrl = new URL("/sign-in", req.url);
  loginUrl.searchParams.set("callbackUrl", req.nextUrl.pathname);

  return NextResponse.redirect(loginUrl);
}

export function proxy(req: NextRequest) {
  const pathname = req.nextUrl.pathname;

  // Allow public pages
  if (PUBLIC_ROUTES.includes(pathname)) {
    return NextResponse.next();
  }

  const token = req.cookies.get("token")?.value;

  if (!token) {
    return redirectToLogin(req);
  }

  try {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT_SECRET is missing");
    }

    jwt.verify(token, secret);

    return NextResponse.next();
  } catch {
    return redirectToLogin(req);
  }
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|woff2?)$).*)",
  ],
};
