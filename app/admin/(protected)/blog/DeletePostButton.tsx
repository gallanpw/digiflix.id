"use client";

import { deletePost } from "./actions";

export default function DeletePostButton({ id, title }: { id: number; title: string }) {
  return (
    <form
      action={() => deletePost(id)}
      onSubmit={(e) => {
        if (!window.confirm(`Hapus artikel "${title}"? Aksi ini tidak bisa dibatalkan.`)) {
          e.preventDefault();
        }
      }}
    >
      <button type="submit" className="text-red-400 hover:text-red-300 font-medium text-xs">
        Delete
      </button>
    </form>
  );
}
