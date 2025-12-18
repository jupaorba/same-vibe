import prisma from "@/lib/prisma";
import { Card } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import { cookies } from "next/headers";
import { ProfileAside } from "@/components/ProfileAside";

import { ProgressiveBlur } from "@/components/ui/progressive-blur";

import { Post, User } from "@/src/generated/client/client";
import Link from "next/link";

type PostWithAuthor = Post & {
  author: User;
};

export default async function Posts() {
  const cookieStore = await cookies();
  const userName = cookieStore.get("userName")?.value || "Invitado";

  const posts: PostWithAuthor[] = await prisma.post.findMany({
    include: {
      author: true,
    },
  });

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20 py-16 px-4 relative">
        <div className="max-w-4xl mx-auto">
          {/* ... Resto del contenido del encabezado ... */}
          <div className="mb-12">
            <h1 className="text-5xl font-bold mb-4 text-foreground">
              Historias
            </h1>
            <p className="text-muted-foreground text-lg">
              Explora historias de la comunidad
            </p>
          </div>

          {posts.length === 0 ? (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground">
                No hay historias disponibles.
              </p>
              <Link
                href="/posts/new"
                className="inline-block mt-4 px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition"
              >
                Escribe algo nuevo
              </Link>
            </Card>
          ) : (
            <div className="grid gap-6">
              {/* Aquí va el mapeo de posts, sin ProgressiveBlur individual */}
              {posts.map((post) => (
                <div key={post.id}>
                  <Link href={`/posts/${post.id}`}>
                    <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-4">
                          <h2 className="text-2xl font-bold text-foreground hover:text-primary transition flex-1">
                            {post.title}
                          </h2>
                        </div>
                        <p className="text-muted-foreground line-clamp-2">
                          {post.content || "No description available"}
                        </p>
                        <div className="flex items-center justify-between pt-4 border-t">
                          <span className="text-sm text-muted-foreground">
                            escribió{" "}
                            <span className="font-semibold text-foreground">
                              {post.author.name}
                            </span>
                          </span>
                          <span className="text-sm text-primary font-medium">
                            Leer más →
                          </span>
                        </div>
                      </div>
                    </Card>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        <ProfileAside userName={userName} />
      </div>

      <div
        className="fixed inset-x-0 bottom-0 pointer-events-none z-40"
        style={{ height: "30vh" }}
      >
        <ProgressiveBlur height="80%" position="bottom" />
      </div>
    </>
  );
}
