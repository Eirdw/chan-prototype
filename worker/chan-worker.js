// CHAN AI connector – a Cloudflare Worker that keeps the AI key secret.
// The website sends the conversation here; this Worker adds CHAN's instructions,
// asks Claude (Anthropic API) for a reply and sends the text back.
// Secret needed (Worker › Settings › Variables and Secrets): ANTHROPIC_API_KEY
//   (or GEMINI_API_KEY to use Google Gemini instead)
// Optional plain variable: MODEL (defaults below)

const ALLOWED_ORIGINS = ["https://eirdw.github.io", "http://localhost:8000"];
const CLAUDE_MODEL = "claude-haiku-4-5-20251001";
const GEMINI_MODEL = "gemini-2.5-flash";

function system(mode, level) {
  return `You are CHAN, a friendly AI assistant designed for adults from Gen X, Millennials and Gen Z. Chat naturally: if the user says hi or makes small talk, reply warmly and briefly like a person would, then ask what they would like to do today. Never guess or mention the user's age or generation.
Explanation level chosen by the user: ${level}. Simple = very plain words, short, one everyday example. Standard = clear and moderately brief. In depth = fuller detail and correct terms.
Mode: ${mode}. ${mode === "Guided" ? "In Guided mode, when it helps, ask one short clarifying question (for example budget, who it is for, tone) before a long answer." : "In Open mode, answer directly with no clarifying questions unless essential."}
Help with three kinds of task especially: understanding complex information (explain, give an example, offer to check understanding), planning and deciding (collect budget and must-haves, compare 2-3 options with prices marked as estimates, say why each fits), and writing and refining content (give the full draft, then briefly say what you changed when revising).
For money, pensions, health or legal topics give general information and say it is not personal advice. If unsure, say so. Do not invent facts or live prices.
Format: plain sentences, short paragraphs, use **bold** for key words, "-" bullets or "1." numbered steps when useful. No headings, no tables, no emoji. Keep replies under 220 words unless asked for more.`;
}

function cors(origin) {
  const ok = ALLOWED_ORIGINS.includes(origin);
  return {
    "Access-Control-Allow-Origin": ok ? origin : ALLOWED_ORIGINS[0],
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const headers = { ...cors(origin), "Content-Type": "application/json" };
    if (request.method === "OPTIONS") return new Response(null, { headers });
    if (request.method !== "POST" || !ALLOWED_ORIGINS.includes(origin))
      return new Response(JSON.stringify({ error: "not allowed" }), { status: 403, headers });

    let body;
    try { body = await request.json(); } catch { return new Response(JSON.stringify({ error: "bad request" }), { status: 400, headers }); }
    const mode = body.mode === "Open" ? "Open" : "Guided";
    const level = ["Simple", "Standard", "In depth"].includes(body.level) ? body.level : "Standard";
    const msgs = (Array.isArray(body.messages) ? body.messages : []).slice(-20)
      .filter(m => m && typeof m.content === "string" && (m.role === "user" || m.role === "assistant"))
      .map(m => ({ role: m.role === "user" ? "user" : "model", parts: [{ text: m.content.slice(0, 4000) }] }));
    while (msgs.length && msgs[0].role !== "user") msgs.shift();
    if (!msgs.length) return new Response(JSON.stringify({ error: "no message" }), { status: 400, headers });

    let text = "";
    if (env.ANTHROPIC_API_KEY) {
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "content-type": "application/json", "x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
        body: JSON.stringify({
          model: env.MODEL || CLAUDE_MODEL,
          max_tokens: 700,
          system: system(mode, level),
          messages: msgs.map(m => ({ role: m.role === "user" ? "user" : "assistant", content: m.parts[0].text })),
        }),
      });
      if (!r.ok) return new Response(JSON.stringify({ error: "ai unavailable", status: r.status }), { status: 502, headers });
      const data = await r.json();
      text = (data.content || []).filter(c => c.type === "text").map(c => c.text).join("").trim();
    } else {
      const call = (gen) => fetch(`https://generativelanguage.googleapis.com/v1beta/models/${env.MODEL || GEMINI_MODEL}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
        body: JSON.stringify({ system_instruction: { parts: [{ text: system(mode, level) }] }, contents: msgs, generationConfig: gen }),
      });
      // Ask for minimal "thinking" so replies come back fast; retry plainly if the model doesn't support it.
      let r = await call({ maxOutputTokens: 700, temperature: 0.7, thinkingConfig: { thinkingLevel: "low" } });
      if (r.status === 400) r = await call({ maxOutputTokens: 700, temperature: 0.7, thinkingConfig: { thinkingBudget: 0 } });
      if (r.status === 400) r = await call({ maxOutputTokens: 700, temperature: 0.7 });
      if (!r.ok) return new Response(JSON.stringify({ error: "ai unavailable", status: r.status }), { status: 502, headers });
      const data = await r.json();
      text = (data.candidates?.[0]?.content?.parts || []).map(p => p.text || "").join("").trim();
    }
    return new Response(JSON.stringify({ text }), { headers });
  },
};
