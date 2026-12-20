import { NextRequest, NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { toast } from "sonner";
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

function redirectToLogin(req: NextRequest, message?: string) {
  const loginUrl = new URL("/sign-in", req.url);

  loginUrl.searchParams.set("callbackUrl", req.nextUrl.pathname);

  if (message) {
    loginUrl.searchParams.set("message", message);
  }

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
    return redirectToLogin(req, "Please log in to access this page.");
  }

  try {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT_SECRET is missing");
    }

    const authUser = getAuthUser(req);

    // console.log("Authenticated user:", authUser);

    if (!authUser) {
      return redirectToLogin(req, "Please login to access this page.");
    }

    if (pathname.startsWith("/clinic") && authUser.role !== "clinic_staff") {
      return redirectToLogin(
        req,
        "You do not have permission to access this page.",
      );
    }

    if (pathname.startsWith("/admin") && authUser.role !== "admin") {
      return redirectToLogin(
        req,
        "You do not have permission to access this page.",
      );
    }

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
