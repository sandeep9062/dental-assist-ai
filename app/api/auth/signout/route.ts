import { NextRequest, NextResponse } from "next/server";

export async function GET(_req: NextRequest) {
  const response = NextResponse.json({ success: true });

  // Clear the JWT cookie by setting it with maxAge=0
  response.cookies.set("token", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    maxAge: 0,
    path: "/",
  });

  return response;
}