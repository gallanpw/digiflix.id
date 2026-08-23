import PlatformForm from "../PlatformForm";
import { createPlatform } from "../actions";

export default async function NewPlatformPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-text mb-2">Tambah Platform</h1>
        <p className="text-muted">Tambah platform streaming baru — status Draft dulu kalau belum siap tampil publik</p>
      </div>

      <PlatformForm action={createPlatform} error={error} />
    </div>
  );
}
