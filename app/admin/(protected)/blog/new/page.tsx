import PostForm from "../PostForm";
import { createPost } from "../actions";

export default async function NewPostPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-text mb-2">Tambah Artikel</h1>
        <p className="text-muted">Tulis artikel baru — pilih status Draft dulu kalau belum siap publish</p>
      </div>

      <PostForm action={createPost} error={error} />
    </div>
  );
}
