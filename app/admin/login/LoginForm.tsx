"use client";

import { useActionState } from "react";
import { authenticate, type LoginState } from "./actions";

export default function LoginForm({ callbackUrl }: { callbackUrl: string }) {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(authenticate.bind(null, callbackUrl), {});

  return (
    <form action={formAction} className="space-y-4">
      {state?.error && (
        <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-sm text-red-400">
          {state.error}
        </div>
      )}

      <div>
        <label htmlFor="identifier" className="block text-sm font-medium text-white mb-1.5">
          Email
        </label>
        <input
          id="identifier"
          name="identifier"
          type="email"
          placeholder="admin@digiflix.id"
          required
          className="w-full px-4 py-3 bg-[#1a1a24] border border-[#2a2a35] rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors text-sm"
        />
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium text-white mb-1.5">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          placeholder="••••••••"
          required
          className="w-full px-4 py-3 bg-[#1a1a24] border border-[#2a2a35] rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors text-sm"
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold rounded-xl transition-all text-sm disabled:opacity-60"
      >
        {pending ? "Memeriksa..." : "Masuk"}
      </button>
    </form>
  );
}
