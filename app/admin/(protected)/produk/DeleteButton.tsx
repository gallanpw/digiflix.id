"use client";

export default function DeleteButton({
  action,
  confirmText,
}: {
  action: () => void;
  confirmText: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!window.confirm(confirmText)) {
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
