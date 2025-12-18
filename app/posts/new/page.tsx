import Form from "next/form";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Navigation from "@/components/Navigation";
import Link from "next/link";

export default function NewPost() {
  async function createPost(formData: FormData) {
    "use server";

    const cookieStore = await cookies();
    const userIdCookie = cookieStore.get("userId");

    if (!userIdCookie || !userIdCookie.value) {
      redirect("/login");
    }

    const userId = parseInt(userIdCookie.value);
    const title = formData.get("title") as string;
    const content = formData.get("content") as string;

    if (!title.trim() || !content.trim()) {
      return;
    }

    await prisma.post.create({
      data: {
        title,
        content,
        authorId: userId,
      },
    });

    revalidatePath("/posts");
    redirect("/posts");
  }

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20 py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">
              Escribe una historia
            </h1>
            <p className="text-muted-foreground">
              Comparte ideas con la comunidad
            </p>
          </div>

          <Card className="p-8">
            <Form action={createPost} className="space-y-6">
              <div className="space-y-2">
                <label
                  htmlFor="title"
                  className="block text-sm font-semibold text-foreground"
                >
                  Título
                </label>
                <Input
                  type="text"
                  id="title"
                  name="title"
                  placeholder="Hace unos días en la playa..."
                  required
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="content"
                  className="block text-sm font-semibold text-foreground"
                >
                  Contenido
                </label>
                <Textarea
                  id="content"
                  name="content"
                  placeholder="Escribe tu historia aquí... (Markdown soportado)"
                  rows={10}
                  required
                  className="w-full"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <Button type="submit" className="flex-1 py-3 font-medium">
                  Publicar
                </Button>
                <Link href="/posts" className="flex-1">
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full py-3 font-medium"
                  >
                    Cancelar
                  </Button>
                </Link>
              </div>
            </Form>
          </Card>

          <div className="mt-8 p-4 bg-secondary/30 rounded-lg border">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold">Tip:</span> Tu historia será
              visible para otros usuarios una vez publicada.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
