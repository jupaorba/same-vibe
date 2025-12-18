import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import DeletePostButton from "@/components/DeletePostButton";
import RichContent from "@/components/RichContent";
import Navigation from "@/components/Navigation";
import { cookies } from "next/headers";
import Link from "next/link";

export default async function Post({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const cookieStore = await cookies();
  const userId = cookieStore.get("userId")?.value;
  const post = await prisma.post.findUnique({
    where: { id: parseInt(id) },
    include: {
      author: true,
    },
  });

  if (!post) {
    notFound();
  }

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20 py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <Link href="/posts">
              <Button
                variant="ghost"
                className="mb-6 pl-0 hover:pl-1 transition-all"
              >
                ← Back to Posts
              </Button>
            </Link>
          </div>

          <article className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl font-bold text-foreground leading-tight">
                {post.title}
              </h1>
              <div className="flex items-center justify-between pt-4 border-t border-b py-4">
                <div>
                  <p className="text-sm text-muted-foreground">Escrito por</p>
                  <p className="text-lg font-semibold text-foreground">
                    {post.author.name}
                  </p>
                </div>
                {parseInt(userId || "0") === post.authorId && (
                  <DeletePostButton postId={post.id} postTitle={post.title} />
                )}
              </div>
            </div>

            <Card className="p-8 bg-card">
              <div className="text-foreground text-lg leading-relaxed">
                <RichContent content={post.content || ""} />
              </div>
            </Card>

            <div className="flex gap-4 pt-8">
              <Link href="/posts/new" className="flex-1">
                <Button className="w-full py-3">Publica de nuevo</Button>
              </Link>
              <Link href="/posts" className="flex-1">
                <Button variant="outline" className="w-full py-3">
                  Ver todas las historias
                </Button>
              </Link>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
