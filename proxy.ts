// app/proxy.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

export function proxy(req: NextRequest) {
  const url = req.nextUrl.clone();
  const path = req.nextUrl.pathname;

  // ❌ VERY IMPORTANT:
  // Do NOT protect admin login page
  if (path === "/admin/login") {
    return NextResponse.next();
  }

  // Protect all other /admin routes
  if (path.startsWith("/admin")) {
    const token =
      req.cookies.get("token")?.value ||
      req.cookies.get("admin-token")?.value ||
      null;

    if (!token) {
      url.pathname = "/admin/login";
      return NextResponse.redirect(url);
    }

    try {
      const decoded: any = jwt.verify(token, process.env.JWT_SECRET as string);

      if (decoded.role !== "ADMIN") {
        url.pathname = "/";
        return NextResponse.redirect(url);
      }
    } catch (err) {
      url.pathname = "/admin/login";
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
