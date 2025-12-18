"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Users, Zap, ArrowRight } from "lucide-react";
import Link from "next/link";
import Marquee from "@/components/magicui/marquee";

interface Post {
  id: number;
  title: string;
  content: string;
  author: {
    name: string;
  };
}

interface FeaturesWithDemoProps {
  posts: Post[];
}

export default function FeaturesWithDemo({ posts }: FeaturesWithDemoProps) {
  return (
    <div className="space-y-24 py-20">
      {/* Demo Posts Section */}
      <section className="px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-foreground mb-16">
            Descubre algunas historias
          </h2>

          <div className="relative h-[500px] w-full overflow-hidden rounded-xl border bg-background/50 backdrop-blur flex flex-col justify-center gap-4">
            {posts.length > 0 ? (
              <>
                <Marquee pauseOnHover className="[--duration:20s]">
                  {posts.map((post) => (
                    <Card
                      key={`row1-${post.id}`}
                      className="mx-4 w-[300px] p-6 hover:shadow-md transition-shadow cursor-pointer border-primary/10 flex-shrink-0"
                    >
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <h3 className="text-lg font-bold text-foreground line-clamp-1">
                            {post.title}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            {post.author.name}
                          </p>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-3">
                          {post.content}
                        </p>
                        <Link
                          href={`/posts/${post.id}`}
                          className="text-xs text-primary hover:underline block pt-2"
                        >
                          Leer más →
                        </Link>
                      </div>
                    </Card>
                  ))}
                </Marquee>
                <Marquee reverse pauseOnHover className="[--duration:20s]">
                  {posts.map((post) => (
                    <Card
                      key={`row2-${post.id}`}
                      className="mx-4 w-[300px] p-6 hover:shadow-md transition-shadow cursor-pointer border-primary/10 flex-shrink-0"
                    >
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <h3 className="text-lg font-bold text-foreground line-clamp-1">
                            {post.title}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            {post.author.name}
                          </p>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-3">
                          {post.content}
                        </p>
                        <Link
                          href={`/posts/${post.id}`}
                          className="text-xs text-primary hover:underline block pt-2"
                        >
                          Leer más →
                        </Link>
                      </div>
                    </Card>
                  ))}
                </Marquee>
              </>
            ) : (
              <div className="flex items-center justify-center h-full p-8">
                <div className="text-center space-y-4">
                  <p className="text-muted-foreground">
                    Aún no hay historias. ¡Sé el primero en compartir una!
                  </p>
                  <Link href="/signup">
                    <Button>Crear mi historia</Button>
                  </Link>
                </div>
              </div>
            )}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-background dark:from-background"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-background dark:from-background"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 hover:shadow-lg transition-shadow bg-card/50 backdrop-blur">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  Publicación Fácil
                </h3>
                <p className="text-muted-foreground">
                  Crea y publica hermosas historias en segundos. Sin necesidad
                  de codificación.
                </p>
              </div>
            </Card>

            <Card className="p-8 hover:shadow-lg transition-shadow bg-card/50 backdrop-blur">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  Construye Comunidad
                </h3>
                <p className="text-muted-foreground">
                  Conecta con otros escritores y lectores. Crece tu audiencia
                  orgánicamente.
                </p>
              </div>
            </Card>

            <Card className="p-8 hover:shadow-lg transition-shadow bg-card/50 backdrop-blur">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  Velocidad Extrema
                </h3>
                <p className="text-muted-foreground">
                  Construido con tecnología moderna para la experiencia más
                  rápida.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
