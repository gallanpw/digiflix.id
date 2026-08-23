import AccountForm from "../AccountForm";
import { createAdmin } from "../actions";

export default async function NewAccountPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-text mb-2">Tambah Akun</h1>
        <p className="text-muted">Buat akun admin atau staff baru</p>
      </div>

      <AccountForm action={createAdmin} error={error} />
    </div>
  );
}
