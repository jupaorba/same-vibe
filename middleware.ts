import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // Obtener la cookie de sesión (userId)
  const userId = request.cookies.get("userId")?.value;

  // Rutas que no requieren autenticación (públicas)
  const publicPaths = ["/", "/login", "/signup"];

  // Verificar si la ruta actual es pública
  const isPublicPath =
    publicPaths.includes(request.nextUrl.pathname) ||
    request.nextUrl.pathname.startsWith("/api/auth") ||
    request.nextUrl.pathname.startsWith("/_next") ||
    request.nextUrl.pathname.includes("favicon.ico");

  // Si no hay usuario y trata de acceder a una ruta protegida
  if (!userId && !isPublicPath) {
    // Redirigir al login
    const loginUrl = new URL("/login", request.url);
    // Opcional: guardar la URL a la que intentaba acceder para redirigir después del login
    // loginUrl.searchParams.set('callbackUrl', request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Si hay usuario y trata de acceder a login o signup, redirigir a /posts (dashboard)
  if (
    userId &&
    (request.nextUrl.pathname === "/login" ||
      request.nextUrl.pathname === "/signup")
  ) {
    return NextResponse.redirect(new URL("/posts", request.url));
  }

  return NextResponse.next();
}

// Configurar en qué rutas se ejecuta el middleware
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api/auth (API routes authentication)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api/auth|_next/static|_next/image|favicon.ico).*)",
  ],
};
