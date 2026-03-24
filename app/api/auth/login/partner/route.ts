import { authenticateUser } from "@/lib/actions/auth.actions";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { sign } from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "changeme";

export async function POST(req: Request) {
  const { email, password } = await req.json();
  const cookieStore = await cookies();
  const { user, error, field } = await authenticateUser({ email, password });

  if (!user) {
    // Return field-specific error if present
    return NextResponse.json({ success: false, error, field }, { status: 401 });
  }

  if (user.role !== "PARTNER") {
    return NextResponse.json(
      { success: false, error: "Unauthorized role", field: "email" },
      { status: 403 }
    );
  }

  // Create JWT token
  const token = sign({ userId: user.id, role: user.role }, JWT_SECRET, { expiresIn: "7d" });
  // Set cookie
  cookieStore.set("token", token, {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7
  });
  return NextResponse.json({ success: true, role: user.role });
}
