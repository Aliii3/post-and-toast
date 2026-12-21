import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, mobile } = body ?? {};

    if (!name || !email || !mobile) {
      return NextResponse.json(
        { error: "Missing required creator profile fields." },
        { status: 400 }
      );
    }

    // Hook into your creator database / Airtable / Notion / webhook here
    return NextResponse.json(
      {
        ok: true,
        message: "Creator application submitted.",
        receivedAt: new Date().toISOString(),
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
