
// Protects /dashboard routes for authenticated users only:
import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  
  const token = request.cookies.get("token")?.value;

  if (token) {
    return NextResponse.next();              
  }

  const url = new URL("/login", request.url);
  return NextResponse.redirect(url);                
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
