import { auth } from "@/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  // console.log("proxy is running:", req.nextUrl.pathname);
  const isLoggedIn = !!req.auth;
  const { pathname } = req.nextUrl;
  const isAuthPage = pathname.startsWith("/auth");
  const isApiRoute = pathname.startsWith("/api");

  if (isAuthPage || isApiRoute) return NextResponse.next();

  if (!isLoggedIn) {
    return NextResponse.redirect(new URL("/auth/signin", req.nextUrl));

    // return NextResponse.next();
  }

  return NextResponse.next();
});

export const config = {
  matcher: [`/((?!_next/static|_next/image|favicon.ico).*)`],
};
