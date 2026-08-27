import { NextResponse } from "next/server";

interface LeadPayload {
  intent?: "sell" | "rent";
  cadastral?: string;
  region?: string;
  name?: string;
  phone?: string;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function POST(request: Request) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    console.error("TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not configured");
    return NextResponse.json(
      { ok: false, error: "Server is not configured" },
      { status: 500 }
    );
  }

  let payload: LeadPayload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body" },
      { status: 400 }
    );
  }

  const intent = payload.intent === "rent" ? "rent" : "sell";
  const cadastral = payload.cadastral?.trim() ?? "";
  const region = payload.region?.trim() ?? "";
  const name = payload.name?.trim() ?? "";
  const phone = payload.phone?.trim() ?? "";

  if (!cadastral || !region || !phone) {
    return NextResponse.json(
      { ok: false, error: "Missing required fields" },
      { status: 400 }
    );
  }

  const intentLabel = intent === "rent" ? "Оренда" : "Продаж";

  const lines = [
    `<b>Нова заявка з сайту — ${intentLabel}</b>`,
    "",
    `<b>Кадастровий номер:</b> ${escapeHtml(cadastral)}`,
    `<b>Область:</b> ${escapeHtml(region)}`,
    name ? `<b>Ім'я:</b> ${escapeHtml(name)}` : null,
    `<b>Телефон:</b> ${escapeHtml(phone)}`,
  ].filter((line): line is string => line !== null);

  try {
    const telegramRes = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: lines.join("\n"),
          parse_mode: "HTML",
        }),
      }
    );

    if (!telegramRes.ok) {
      const errBody = await telegramRes.text();
      console.error("Telegram API error:", telegramRes.status, errBody);
      return NextResponse.json(
        { ok: false, error: "Failed to send message" },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Failed to reach Telegram API:", err);
    return NextResponse.json(
      { ok: false, error: "Failed to send message" },
      { status: 502 }
    );
  }
}
