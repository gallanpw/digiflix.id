import NextAuth, { AuthError } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { and, eq, isNull } from "drizzle-orm";
import { db } from "@/db";
import { admins } from "@/db/schema";

async function verifyAdminCredentials(email: string, password: string) {
  const [account] = await db
    .select()
    .from(admins)
    .where(and(eq(admins.email, email), eq(admins.status, "active"), isNull(admins.deletedAt)));

  if (!account) return null;

  const passwordMatches = await bcrypt.compare(password, account.passwordHash);
  if (!passwordMatches) return null;

  return { id: String(account.id), name: account.name, email: account.email, role: account.role };
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        identifier: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        const identifier = credentials?.identifier;
        const password = credentials?.password;
        if (typeof identifier !== "string" || typeof password !== "string") return null;
        return verifyAdminCredentials(identifier, password);
      },
    }),
  ],
  session: { strategy: "jwt" },
  pages: {
    signIn: "/admin/login",
  },
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.role = (user as { role?: "admin" | "staff" }).role;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.role = token.role as "admin" | "staff" | undefined;
        session.user.id = token.sub ?? "";
      }
      return session;
    },
  },
  logger: {
    error(error) {
      // Wrong email/password is an expected, user-facing outcome (handled
      // in the login form) — don't spam the server console for it.
      if (error instanceof AuthError && error.type === "CredentialsSignin") return;
      console.error(error);
    },
  },
});
