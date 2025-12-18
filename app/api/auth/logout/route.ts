import { NextRequest, NextResponse } from "next/server";

function clearCookies(response: NextResponse) {
  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    maxAge: 0,
    path: "/",
  };

  response.cookies.set("userId", "", cookieOptions);
  response.cookies.set("sessionToken", "", cookieOptions);

  // userName is not httpOnly usually, but let's clear it the same way or with less restrictions
  response.cookies.set("userName", "", {
    ...cookieOptions,
    httpOnly: false,
  });
}

export async function POST(request: NextRequest) {
  const response = NextResponse.json(
    { message: "Sesión cerrada exitosamente" },
    { status: 200 }
  );
  clearCookies(response);
  return response;
}

export async function GET(request: NextRequest) {
  // Obtener URL de redirección (por defecto a home)
  const searchParams = request.nextUrl.searchParams;
  const callbackUrl = searchParams.get("callbackUrl") || "/";

  const response = NextResponse.redirect(new URL(callbackUrl, request.url));
  clearCookies(response);
  return response;
}
