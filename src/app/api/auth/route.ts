import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const PASSWORD = "password";

export async function POST(request: Request) {
	const { password } = await request.json();

	if (password !== PASSWORD) {
		return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
	}

	const cookieStore = await cookies();
	cookieStore.set("dayflow-session", "authenticated", {
		httpOnly: true,
		secure: process.env.NODE_ENV === "production",
		sameSite: "lax",
		maxAge: 60 * 60 * 24 * 30,
		path: "/",
	});

	return NextResponse.json({ success: true });
}
