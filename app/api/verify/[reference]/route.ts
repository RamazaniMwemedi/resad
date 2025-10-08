import { NextResponse, NextRequest } from "next/server";

export async function GET(
  req: NextRequest,
  context: any
): Promise<NextResponse> {
  const { params } = context || {};
  const { reference } = params || {};
  try {
    const secret =
      process.env.PAYSTACK_SECRET_KEY ||
      process.env.NEXT_PUBLIC_PAYSTACK_SECRET_KEY;
    if (!secret) {
      return NextResponse.json(
        { ok: false, error: "Missing Paystack secret key" },
        { status: 500 }
      );
    }

    const resp = await fetch(
      `https://api.paystack.co/transaction/verify/${reference}`,
      {
        headers: { Authorization: `Bearer ${secret}` },
      }
    );
    const data = await resp.json();
    return NextResponse.json({ ok: true, data });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { ok: false, error: "Verification failed" },
      { status: 500 }
    );
  }
}
