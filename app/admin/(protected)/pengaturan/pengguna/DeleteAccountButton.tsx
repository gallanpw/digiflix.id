"use client";

export default function DeleteAccountButton({ action, name }: { action: () => void; name: string }) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!window.confirm(`Hapus akun "${name}"? Aksi ini tidak bisa dibatalkan lewat UI.`)) {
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
