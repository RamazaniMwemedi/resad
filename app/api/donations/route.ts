import { NextResponse } from "next/server";

// Simple in-memory storage for demo purposes. Replace with DB in production.
const donations: any[] = [];

export async function POST(req: Request) {
  try {
    const body = await req.json();
    // Expected body: { reference, amount, email, name, currency, metadata }
    const record = {
      id: donations.length + 1,
      createdAt: new Date().toISOString(),
      ...body,
    };
    donations.push(record);
    return NextResponse.json({ ok: true, donation: record }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { ok: false, error: "Failed to save donation" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ ok: true, donations });
}
