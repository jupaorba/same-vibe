"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";

export default function Navigation() {
  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-bold text-foreground hover:text-primary transition"
        >
          SameVibe
        </Link>

        <div className="flex items-center gap-4">
          <Link href="/posts">
            <Button variant="ghost">Historias</Button>
          </Link>
          <Link href="/posts/new">
            <Button variant="default">Publicar</Button>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            onClick={async () => {
              await fetch("/api/auth/logout", { method: "POST" });
              window.location.href = "/login";
            }}
            title="Cerrar sesión"
          >
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
