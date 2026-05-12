import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { getServiceSupabase } from "@/lib/supabase/admin";

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  session: { strategy: "jwt", maxAge: 60 * 60 * 8 },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      name: "Credenciales",
      credentials: {
        email: { label: "Correo", type: "email" },
        password: { label: "Contraseña", type: "password" },
      },
      authorize: async (credentials) => {
        const parsed = z
          .object({ email: z.string().email(), password: z.string().min(1) })
          .safeParse(credentials);
        if (!parsed.success) return null;

        const sb = getServiceSupabase();
        if (!sb) return null;

        const email = parsed.data.email.toLowerCase();
        const { data: profile, error } = await sb
          .from("profiles")
          .select("id,email,password_hash,role,provisional_expires_at")
          .eq("email", email)
          .maybeSingle();

        if (error || !profile) return null;

        const valid = await bcrypt.compare(parsed.data.password, profile.password_hash);
        if (!valid) return null;

        if (profile.role === "provisional") {
          if (!profile.provisional_expires_at) return null;
          if (new Date(profile.provisional_expires_at).getTime() < Date.now()) return null;
        }

        return {
          id: profile.id,
          email: profile.email,
          role: profile.role as "admin" | "provisional",
          provisionalExpiresAt: profile.provisional_expires_at as string | null,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user && "id" in user) {
        token.sub = user.id as string;
        token.id = user.id as string;
        token.role = user.role as "admin" | "provisional";
        token.provisionalExpiresAt = user.provisionalExpiresAt ?? null;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = (token.id as string) ?? token.sub ?? "";
        session.user.role = token.role as "admin" | "provisional";
        session.user.provisionalExpiresAt = (token.provisionalExpiresAt as string | null | undefined) ?? null;
      }
      return session;
    },
  },
});
