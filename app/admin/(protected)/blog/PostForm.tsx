"use client";

import { useState } from "react";
import { slugify } from "@/lib/slugify";
import type { Post } from "@/db/schema";

const ERROR_MESSAGES: Record<string, string> = {
  "missing-fields": "Judul, excerpt, dan konten wajib diisi.",
  "duplicate-slug": "Slug sudah dipakai artikel lain — ganti slug-nya.",
};

export default function PostForm({
  post,
  action,
  error,
}: {
  post?: Post;
  action: (formData: FormData) => void;
  error?: string;
}) {
  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(post));

  function handleTitleChange(value: string) {
    setTitle(value);
    if (!slugTouched) setSlug(slugify(value));
  }

  return (
    <form action={action} className="space-y-6">
      {error && (
        <div className="bg-red-500/20 border border-red-500/50 text-red-300 px-6 py-3 rounded-lg">
          {ERROR_MESSAGES[error] ?? "Terjadi kesalahan, coba lagi."}
        </div>
      )}

      <div className="bg-surface rounded-xl p-6 border border-border space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-muted mb-2">
            Judul <span className="text-red-400">*</span>
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="Judul artikel"
            className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        <div>
          <label htmlFor="slug" className="block text-sm font-medium text-muted mb-2">
            Slug <span className="text-red-400">*</span>
          </label>
          <input
            id="slug"
            name="slug"
            type="text"
            required
            value={slug}
            onChange={(e) => {
              setSlugTouched(true);
              setSlug(e.target.value);
            }}
            placeholder="judul-artikel"
            className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors font-mono text-sm"
          />
          <p className="text-xs text-muted mt-1.5">URL publik: /blog/{slug || "..."}</p>
        </div>

        <div>
          <label htmlFor="excerpt" className="block text-sm font-medium text-muted mb-2">
            Excerpt <span className="text-red-400">*</span>
          </label>
          <textarea
            id="excerpt"
            name="excerpt"
            required
            rows={2}
            defaultValue={post?.excerpt}
            placeholder="Ringkasan singkat untuk daftar artikel & meta description"
            className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
          />
        </div>

        <div>
          <label htmlFor="coverImageUrl" className="block text-sm font-medium text-muted mb-2">
            URL Gambar Cover (opsional)
          </label>
          <input
            id="coverImageUrl"
            name="coverImageUrl"
            type="text"
            defaultValue={post?.coverImageUrl ?? ""}
            placeholder="https://..."
            className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        <div>
          <label htmlFor="content" className="block text-sm font-medium text-muted mb-2">
            Konten (Markdown) <span className="text-red-400">*</span>
          </label>
          <textarea
            id="content"
            name="content"
            required
            rows={16}
            defaultValue={post?.content}
            placeholder={"Tulis konten artikel di sini. Mendukung Markdown:\n\n## Judul Bagian\n\nParagraf, **tebal**, *miring*, daftar, dsb."}
            className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors font-mono text-sm resize-y"
          />
        </div>
      </div>

      <div className="bg-surface rounded-xl p-6 border border-border">
        <label className="block text-sm font-medium text-muted mb-3">Status</label>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="status" value="draft" defaultChecked={!post || post.status === "draft"} className="accent-blue-600" />
            <span className="text-text text-sm">Draft</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="status" value="published" defaultChecked={post?.status === "published"} className="accent-blue-600" />
            <span className="text-text text-sm">Published (tampil di halaman publik)</span>
          </label>
        </div>
      </div>

      <div className="flex gap-4">
        <button
          type="submit"
          className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-text font-semibold rounded-lg transition-all"
        >
          {post ? "Simpan Perubahan" : "Buat Artikel"}
        </button>
        <a href="/admin/blog" className="px-8 py-3 bg-border hover:bg-surface-2 text-text font-semibold rounded-lg transition-colors">
          Batal
        </a>
      </div>
    </form>
  );
}
