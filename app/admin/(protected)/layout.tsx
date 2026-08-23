import { auth } from "@/auth";
import AdminSidebar from "@/components/AdminSidebar";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  return (
    <AdminSidebar name={session?.user?.name ?? "Admin"} email={session?.user?.email ?? ""} role={session?.user?.role ?? "staff"}>
      {children}
    </AdminSidebar>
  );
}
