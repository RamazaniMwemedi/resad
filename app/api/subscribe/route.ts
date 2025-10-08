import { NextResponse } from "next/server";

type SubscriptionRecord = {
  id: string;
  reference: string;
  email: string;
  amount: number;
  status: string;
  paystackSubscriptionId?: number;
};

const subscriptions: SubscriptionRecord[] = [];

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { reference, email, amount } = body;

    const secret = process.env.PAYSTACK_SECRET_KEY;
    if (!secret) {
      return NextResponse.json({ ok: false, error: "Missing PAYSTACK_SECRET_KEY" }, { status: 500 });
    }

    // verify transaction
    const verifyResp = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
      headers: { Authorization: `Bearer ${secret}` },
    });
    const verifyJson = await verifyResp.json();
    if (!verifyJson || !verifyJson.data || verifyJson.data.status !== "success") {
      return NextResponse.json({ ok: false, error: "Payment verification failed", verifyJson }, { status: 400 });
    }

    // extract authorization code
    const authorization = verifyJson.data.authorization;
    const authorization_code = authorization && authorization.authorization_code;

    if (!authorization_code) {
      return NextResponse.json({ ok: false, error: "No authorization code returned" }, { status: 400 });
    }

    // Create subscription using Paystack subscription endpoint
    // Paystack subscriptions API requires a plan or schedule; to keep this demo simple,
    // we'll create a subscription using the "create subscription" endpoint with amount and authorization_code.

    const subResp = await fetch(`https://api.paystack.co/transaction/submit_subscription`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secret}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        authorization_code,
        amount: amount * 100, // ensure smallest unit
        email,
      }),
    });
    const subJson = await subResp.json();

    const record: SubscriptionRecord = {
      id: `sub_${Math.random().toString(36).slice(2, 9)}`,
      reference,
      email,
      amount,
      status: subJson.status ? "active" : "pending",
      paystackSubscriptionId: subJson.data ? subJson.data.subscription_code : undefined,
    };
    subscriptions.push(record);

    return NextResponse.json({ ok: true, data: { record, subJson } });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ ok: false, error: "Subscription creation failed" }, { status: 500 });
  }
}
