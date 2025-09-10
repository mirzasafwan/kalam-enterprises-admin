import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth({
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized: ({ req, token }) => {
      if (!token) {
        return false; // Redirect to /login
      }
      if (token.approved !== true) {
        const url = new URL("/auth/error", req.nextUrl.origin);
        url.searchParams.set("error", "AccessDenied");
        return NextResponse.redirect(url);
      }
      return true;
    },
  },
});

export const config = {
  matcher: ["/dashboard", "/dashboard/:path*"],
};