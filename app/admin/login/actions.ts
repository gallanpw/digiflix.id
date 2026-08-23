"use server";

import { cookies } from "next/headers";
import { AuthError } from "next-auth";
import { signIn } from "@/auth";
import { safeRedirectPath } from "@/lib/safe-redirect";

export interface LoginState {
  error?: string;
}

const ERROR_MESSAGES: Record<string, string> = {
  CredentialsSignin: "Email/username atau password salah.",
};

export async function authenticate(callbackUrl: string, _prevState: LoginState, formData: FormData): Promise<LoginState> {
  (await cookies()).delete("admin_callback");

  try {
    await signIn("credentials", {
      identifier: formData.get("identifier"),
      password: formData.get("password"),
      redirectTo: safeRedirectPath(callbackUrl, "/admin"),
    });
    return {};
  } catch (err) {
    if (err instanceof AuthError) {
      return { error: ERROR_MESSAGES[err.type] ?? "Gagal masuk. Coba lagi." };
    }
    // Successful signIn throws Next.js's internal redirect signal — let it propagate.
    throw err;
  }
}
