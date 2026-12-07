import { NextResponse } from "next/server";

// 👇 ВСТАВЬ СЮДА АДРЕС ТВОЕГО ВОРКЕРА С CLOUDFLARE
const TELEGRAM_PROXY_URL = "https://telegram-proxy.litvinenko-danechka.workers.dev";

export async function POST(req: Request) {
  try {
    const { name, phone, service } = await req.json();

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      console.error("ОШИБКА: Ключи не найдены в .env.local");
      return NextResponse.json({ error: "Ключи не найдены" }, { status: 500 });
    }

    const text = `🏍️ *Новая заявка!*\n\n👤 Имя: ${name}\n📞 Телефон: ${phone}\n🛠️ Услуга: ${service || "не указана"}`;

    // Используем наш прокси-сервер вместо api.telegram.org
    const tgRes = await fetch(`${TELEGRAM_PROXY_URL}/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        chat_id: chatId, 
        text: text, 
        parse_mode: "Markdown" 
      }),
    });

    const tgData = (await tgRes.json()) as any;

    if (!tgRes.ok) {
      console.error("ТЕЛЕГРАМ ОТВЕТИЛ ОШИБКОЙ:", tgData);
      return NextResponse.json({ error: tgData.description || "Ошибка Телеграма" }, { status: 500 });
    }

    console.log("УСПЕХ! Сообщение отправлено через прокси Cloudflare.");
    return NextResponse.json({ ok: true });

  } catch (err: any) {
    console.error("ОШИБКА СЕРВЕРА (Cloudflare proxy):", err.message);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}