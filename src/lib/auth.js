import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import prisma from "@/lib/prisma";

export const authOptions = {
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: "jwt",
  },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/login",
    error: "/auth/error",
  },
  events: {},
  callbacks: {
    async signIn({ user, account }) {
      let dbUser = await prisma.user.findUnique({ where: { id: user.id } });
      if (!dbUser) {
        try {
          // Create User
          dbUser = await prisma.user.create({
            data: {
              id: user.id,
              email: user.email,
              name: user.name,
              image: user.image,
              approved: false,
            },
          });
          console.log("[signIn Callback] New user created:", dbUser);
          // Create Account
          await prisma.account.create({
            data: {
              id: account.id || crypto.randomUUID(),
              userId: user.id,
              type: account.type || "oauth",
              provider: account.provider,
              providerAccountId: account.providerAccountId,
              refresh_token: account.refresh_token,
              access_token: account.access_token,
              expires_at: account.expires_at,
              token_type: account.token_type,
              scope: account.scope,
              id_token: account.id_token,
              session_state: account.session_state,
            },
          });
          console.log("[signIn Callback] Account created for provider:", account.provider);
        } catch (error) {
          console.error("[signIn Callback] Error creating user or account:", error);
          return "/auth/error?error=AccountCreationFailed";
        }
        console.log("[signIn Callback] New user, blocking sign-in (unapproved)");
        return "/auth/error?error=AccessDenied";
      }
      if (dbUser.approved !== true) {
        return "/auth/error?error=AccessDenied";
      }
      return true;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.approved = user.approved ?? false;
      }
      return token;
    },
    async session({ session, token }) {
      // Check if user is approved
      const dbUser = await prisma.user.findUnique({ where: { id: token.id } });
      if (!dbUser || dbUser.approved !== true) {
        // Invalidate session and redirect
        session.user = null; // Clear session data
        throw new Error("AccessDenied"); // This will trigger a redirect in the client
      }
      session.user.id = token.id;
      session.user.approved = token.approved ?? false;
      return session;
    },
    async redirect({ url, baseUrl }) {
      // Respect /auth/error redirects from signIn or session callbacks
      if (url.includes("/auth/error")) {
        return url;
      }
      // If url is absolute, parse callbackUrl from query string
      let callbackUrl = "/dashboard/products"; // Default
      try {
        const parsedUrl = new URL(url, baseUrl); // Make url absolute using baseUrl
        callbackUrl = parsedUrl.searchParams.get("callbackUrl") || "/dashboard/products";
      } catch (error) {
        // Fallback to /dashboard/products if url is invalid
      }
      // Ensure callbackUrl is relative and starts with "/"
      callbackUrl = callbackUrl.startsWith("/") ? callbackUrl : "/" + callbackUrl;
      return `${baseUrl}${callbackUrl}`;
    },
  },
};

export default NextAuth(authOptions);