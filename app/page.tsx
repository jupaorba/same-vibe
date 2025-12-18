import { Button } from "@/components/ui/button";
import FeaturesWithDemo from "@/components/FeaturesWithDemo";
import prisma from "@/lib/prisma";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DotPattern } from "@/components/magicui/dot-pattern";

import { cn } from "@/lib/utils";

export default async function Home() {
  const posts = (
    await prisma.post.findMany({
      include: {
        author: true,
      },
      take: 6,
    })
  ).map((post) => ({
    ...post,
    content: post.content ?? "", // Ensure content is always a string
    author: {
      ...post.author,
      name: post.author.name ?? "Anonymous", // Ensure author.name is always a string
    },
  }));

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <DotPattern
        className={cn(
          "[mask-image:radial-gradient(1000px_circle_at_center,white,transparent)]"
        )}
      />

      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-foreground">
            SameVibe
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost">Inicia sesión</Button>
            </Link>
            <Link href="/signup">
              <Button>Comenzar</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 text-center space-y-8 relative overflow-hidden">
        <div className="space-y-4 max-w-3xl mx-auto relative z-10">
          <h1 className="text-6xl md:text-7xl font-bold text-foreground tracking-tight">
            Comparte tu Mood
          </h1>
          <p className="text-xl text-muted-foreground">
            Conecta y comparte tus anécdotas con otras personas.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8 relative z-10">
          <Link href="/signup">
            <Button size="lg" className="gap-2 px-8 py-6 text-lg">
              Comparte algo
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section with Demo */}
      <FeaturesWithDemo posts={posts} />

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto text-center space-y-8 bg-primary/5 border border-primary/10 rounded-2xl p-12">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold text-foreground">
              ¿Listo para compartir tu historia?
            </h2>
            <p className="text-lg text-muted-foreground">
              Únete a miles de escritores creando contenido significativo cada
              día.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/signup" className="flex-1 sm:flex-none">
              <Button size="lg" className="w-full gap-2">
                Crear cuenta gratis
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="/posts" className="flex-1 sm:flex-none">
              <Button variant="outline" size="lg" className="w-full">
                Ver historias recientes
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-background/50 py-12 px-4">
        <div className="max-w-6xl mx-auto text-center text-muted-foreground">
          <p>&copy; 2025 SameVibe. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
