import { and, eq, isNull } from "drizzle-orm";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/db";
import { admins } from "@/db/schema";
import AccountForm from "../../AccountForm";
import { updateAdmin } from "../../actions";

export const dynamic = "force-dynamic";

export default async function EditAccountPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const accountId = Number(id);
  if (!Number.isInteger(accountId)) notFound();

  const [account] = await db
    .select()
    .from(admins)
    .where(and(eq(admins.id, accountId), isNull(admins.deletedAt)));
  if (!account) notFound();

  const session = await auth();
  const isSelf = session?.user?.id ? Number(session.user.id) === accountId : false;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-text mb-2">Edit Akun</h1>
        <p className="text-muted">{account.name}</p>
      </div>

      <AccountForm account={account} action={updateAdmin.bind(null, accountId)} error={error} isSelf={isSelf} />
    </div>
  );
}
