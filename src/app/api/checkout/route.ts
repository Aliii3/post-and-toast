import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, packageId } = body ?? {};

    if (!name || !email || !phone || !packageId) {
      return NextResponse.json(
        { error: "Missing required business checkout fields." },
        { status: 400 }
      );
    }

    // Hook into Stripe / Paymob / Tap Payments or your order CRM here
    return NextResponse.json(
      {
        ok: true,
        orderRef: `PT-${Date.now().toString(36).toUpperCase()}`,
        packageId,
        receivedAt: new Date().toISOString(),
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
