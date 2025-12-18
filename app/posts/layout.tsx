import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import React from "react";

export default async function PostsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const userId = cookieStore.get("userId")?.value;
  const sessionToken = cookieStore.get("sessionToken")?.value;

  // Validación básica de cookies
  if (!userId || !sessionToken) {
    redirect("/api/auth/logout?callbackUrl=/");
  }

  const userIdNum = parseInt(userId);
  if (isNaN(userIdNum)) {
    redirect("/api/auth/logout?callbackUrl=/");
  }

  // Verificar sesión en base de datos
  const user = await prisma.user.findUnique({
    where: { id: userIdNum },
    select: { sessionToken: true },
  });

  // Si el usuario no existe o el token de sesión no coincide
  // significa que se inició sesión en otro dispositivo (o sesión inválida)
  if (!user || user.sessionToken !== sessionToken) {
    redirect("/api/auth/logout?callbackUrl=/");
  }

  return <>{children}</>;
}
