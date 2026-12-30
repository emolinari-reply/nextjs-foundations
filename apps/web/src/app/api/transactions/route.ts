import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";

const transactionSchema = z.object({
  userId: z.string().uuid(),
  amount: z.number().positive().max(10_000),
});

// Demo only: each server instance has its own counters.
const requests = new Map<string, { count: number; expiresAt: number }>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const entry = requests.get(ip);

  if (!entry || now >= entry.expiresAt) {
    requests.set(ip, { count: 1, expiresAt: now + 60_000 });
    return false;
  }
  if (entry.count >= 10) return true;
  entry.count += 1;
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for") || "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }
    const result = transactionSchema.safeParse(body);
    if (!result.success) {
      console.error("[transaction] Validation failed", result.error);
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    // Simulated transaction: nothing is charged or saved.
    return NextResponse.json({
      success: true,
      transactionId: crypto.randomUUID(),
      timestamp: Date.now(),
    });
  } catch (error) {
    console.error("[transaction] Error", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export function GET() {
  return NextResponse.json({
    transactions: [
      { id: "1", amount: 100, status: "completed" },
      { id: "2", amount: 250, status: "pending" },
    ],
  });
}
