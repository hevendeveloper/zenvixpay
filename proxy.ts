import { NextResponse, type NextRequest } from "next/server";
import { verify } from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "changeme";

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/") {
    const token = request.cookies.get("token")?.value;

    if (!token) {
      return NextResponse.next();
    }

    try {
      const payload = verify(token, JWT_SECRET) as { role: string };

      if (payload.role === "ADMIN") {
        return NextResponse.redirect(new URL("/admin/dashboard", request.url));
      }

      if (payload.role === "PARTNER") {
        return NextResponse.redirect(new URL("/partner/dashboard", request.url));
      }
    } catch {
      return NextResponse.next();
    }

    return NextResponse.next();
  }

  const token = request.cookies.get("token")?.value;
  if (!token) {
    // Not authenticated, redirect to login
    return NextResponse.redirect(new URL("/login/partner", request.url));
  }
  try {
    const payload = verify(token, JWT_SECRET) as { role: string };
    if (payload.role === "ADMIN") {
      return NextResponse.redirect(new URL("/admin/dashboard", request.url));
    } else if (payload.role === "PARTNER") {
      return NextResponse.redirect(new URL("/partner/dashboard", request.url));
    }
  } catch {
    // Invalid token, redirect to login
    return NextResponse.redirect(new URL("/login/partner", request.url));
  }
  // Default fallback
  return NextResponse.redirect(new URL("/", request.url));
}

export const config = {
  matcher: ["/dashboard", "/"]
};
