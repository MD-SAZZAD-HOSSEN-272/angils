import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      ok: false,
      message:
        "Payment is not configured yet. Connect your SSL payment provider (e.g., Stripe) and create a checkout session here.",
    },
    { status: 501 },
  );
}

