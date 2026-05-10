import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/schemas";

export async function POST(request: Request) {
  const token = process.env.TELEGRAM_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return NextResponse.json(
      { error: "Telegram credentials are not configured" },
      { status: 500 },
    );
  }

  const json = await request.json().catch(() => null);
  const result = contactSchema.safeParse(json);

  if (!result.success) {
    return NextResponse.json({ error: "Invalid request data" }, { status: 400 });
  }

  const { name, phone, message } = result.data;
  const text = `📩 New request
👤 Name: ${name}
📞 Phone: ${phone}
💬 Message: ${message || "-"}`;

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
    }),
  }).catch(() => null);

  if (!response?.ok) {
    return NextResponse.json(
      { error: "Failed to send Telegram message" },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
