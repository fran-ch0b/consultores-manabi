import { auth } from "@/auth";
import { NextResponse } from "next/server";

function provisionalExpired(iso: string | null | undefined) {
  if (!iso) return true;
  return new Date(iso).getTime() < Date.now();
}

export default auth((req) => {
  const { pathname } = req.nextUrl;

  if (pathname.startsWith("/admin")) {
    if (!req.auth) {
      const u = new URL("/login", req.url);
      u.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(u);
    }
    if (req.auth.user.role !== "admin") {
      return NextResponse.redirect(new URL("/", req.url));
    }
    return NextResponse.next();
  }

  if (pathname.startsWith("/portal")) {
    if (!req.auth) {
      const u = new URL("/login", req.url);
      u.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(u);
    }
    if (req.auth.user.role !== "provisional") {
      return NextResponse.redirect(new URL("/", req.url));
    }
    const exp = req.auth.user.provisionalExpiresAt;
    if (provisionalExpired(exp)) {
      return NextResponse.redirect(new URL("/login?expired=1", req.url));
    }
    return NextResponse.next();
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/admin/:path*", "/portal/:path*"],
};
