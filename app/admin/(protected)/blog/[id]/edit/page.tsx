import { and, eq, isNull } from "drizzle-orm";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { posts } from "@/db/schema";
import PostForm from "../../PostForm";
import { updatePost } from "../../actions";

export const dynamic = "force-dynamic";

export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const postId = Number(id);

  if (!Number.isInteger(postId)) notFound();

  const [post] = await db
    .select()
    .from(posts)
    .where(and(eq(posts.id, postId), isNull(posts.deletedAt)));
  if (!post) notFound();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-text mb-2">Edit Artikel</h1>
        <p className="text-muted">{post.title}</p>
      </div>

      <PostForm post={post} action={updatePost.bind(null, postId)} error={error} />
    </div>
  );
}
