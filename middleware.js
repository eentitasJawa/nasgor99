import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

export async function middleware(req) {
  const token = await getToken({ req });
  const { pathname } = req.nextUrl;

  
  if (!token) {
    return NextResponse.redirect(new URL("/login?error=login", req.url));
  }

  
  if (pathname.startsWith("/dashboard/admin") && token.role !== "admin") {
    return NextResponse.redirect(new URL("/dashboard/user?error=forbidden", req.url));
  }

  
  if (pathname.startsWith("/dashboard/user") && token.role !== "user") {
    return NextResponse.redirect(new URL("/dashboard/admin?error=forbidden", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
