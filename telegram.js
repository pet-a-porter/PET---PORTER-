
export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "https://pet-a-porter.github.io",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }

    if (request.method !== "POST") {
      return new Response("PET-A-PORTER is running");
    }

    try {
      const order = await request.json();

      const message = [
        "🐶 НОВАЯ ЗАЯВКА PET-À-PORTER",
        `Имя: ${order.name || "-"}`,
        `Телефон: ${order.phone || "-"}`,
        `Telegram: ${order.telegram || "-"}`,
        `Модель: ${order.product || "-"}`,
        `Размер: ${order.size || "-"}`,
        `Цена: ${order.price || "-"}`
      ].join("\n");

      const result = await fetch(
        `https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: env.CHAT_ID,
            text: message
          })
        }
      );

      const data = await result.json();

      if (!data.ok) {
        return new Response("Telegram error", {
          status: 502,
          headers: cors
        });
      }

      return new Response("OK", { headers: cors });
    } catch {
      return new Response("Invalid request", {
        status: 400,
        headers: cors
      });
    }
  }
};
