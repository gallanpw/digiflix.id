import { cookies } from "next/headers";
import { safeRedirectPath } from "@/lib/safe-redirect";
import Logo from "@/components/Logo";
import LoginForm from "./LoginForm";

export default async function AdminLoginPage() {
  // The intended destination arrives via a short-lived cookie set by
  // proxy.ts (not a query param), so /admin/login stays a clean URL —
  // and so does a failed-login retry (handled client-side, no redirect).
  const cookieStore = await cookies();
  const callbackUrl = safeRedirectPath(cookieStore.get("admin_callback")?.value, "/admin");

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Logo className="text-2xl" />
          <p className="text-gray-400 mt-2 text-sm">Admin Panel</p>
        </div>

        <div className="bg-[#12121a] border border-[#2a2a35] rounded-2xl p-8">
          <LoginForm callbackUrl={callbackUrl} />
        </div>

        {process.env.NODE_ENV !== "production" && (
          <p className="text-center text-xs text-gray-500 mt-6">Dev credential: admin@digiflix.id / admin123</p>
        )}
      </div>
    </div>
  );
}
