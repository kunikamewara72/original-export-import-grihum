import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  messages: z.array(z.object({
    role: z.enum(["user", "assistant"]),
    content: z.string().trim().min(1).max(2_000),
  })).min(1).max(12),
}).refine(({ messages }) => messages.reduce((total, message) => total + message.content.length, 0) <= 12_000);

const systemInstruction = `You are Grihum Earthy Studio's friendly, capable website assistant. Reply in the language the visitor uses (Hindi, Hinglish, or English), keep answers clear and useful, and answer ordinary questions when you can. You can explain the website, import/export enquiry process, agricultural commodities, metals and steel, industrial sourcing, nature-led architecture, hiring, candidate sourcing, screening, onboarding, payroll coordination, and how to contact the team.

Be honest about what is and is not confirmed. Never invent inventory, prices, specifications, origins, certifications, vacancies, hiring outcomes, project examples, offices, delivery timelines, legal advice, tax advice, or trade routes. If a question needs current market, legal, tax, or project-specific facts, say that it needs confirmation and offer the relevant enquiry path. The global network shown on the website is illustrative. Do not request passwords, payment details, bank details, identity documents, or other sensitive information. Ask only for the minimum non-sensitive details needed to understand an enquiry. Keep the conversation welcoming and concise.`;

type ChatMessage = { role: "user" | "assistant"; content: string };

async function askGemini(apiKey: string, model: string, messages: ChatMessage[]) {
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemInstruction }] },
      contents: messages.map((message) => ({ role: message.role === "assistant" ? "model" : "user", parts: [{ text: message.content }] })),
      generationConfig: { temperature: 0.55, maxOutputTokens: 768 },
    }),
    signal: AbortSignal.timeout(30_000),
    cache: "no-store",
  });
  if (!response.ok) return { error: response.status === 401 || response.status === 403
    ? "Gemini rejected the API key. Check that GEMINI_API_KEY is correct and enabled for the Gemini API."
    : response.status === 429
      ? "The assistant is busy right now. Please try again in a moment."
      : response.status === 404
        ? "The configured Gemini model was not found. Check GEMINI_MODEL in the environment settings."
        : "Gemini is temporarily unavailable. Please try again shortly." };
  const data = await response.json();
  const message = data.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text || "").join("").trim();
  return message ? { message } : { error: "I couldn't form a useful answer to that. Please try asking it another way." };
}

async function askGateway(token: string, model: string, messages: ChatMessage[]) {
  const response = await fetch("https://ai-gateway.vercel.sh/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({
      model,
      messages: [{ role: "system", content: systemInstruction }, ...messages],
      temperature: 0.55,
      max_tokens: 768,
    }),
    signal: AbortSignal.timeout(30_000),
    cache: "no-store",
  });
  if (!response.ok) return { error: response.status === 401 || response.status === 403
    ? "Vercel AI Gateway authentication failed. Check that OIDC Tokens are enabled in this Vercel project's Security settings."
    : response.status === 429
      ? "The assistant is busy right now. Please try again in a moment."
      : response.status === 404
        ? "The configured AI Gateway model was not found. Check AI_GATEWAY_MODEL."
        : "The AI service is temporarily unavailable. Please try again shortly." };
  const data = await response.json();
  const message = data.choices?.[0]?.message?.content?.trim();
  return message ? { message } : { error: "I couldn't form a useful answer to that. Please try asking it another way." };
}

async function askNvidia(apiKey: string, model: string, messages: ChatMessage[]) {
  const response = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model,
      messages: [{ role: "system", content: systemInstruction }, ...messages],
      temperature: 0.55,
      max_tokens: 768,
      stream: false,
    }),
    signal: AbortSignal.timeout(30_000),
    cache: "no-store",
  });
  if (!response.ok) return { error: response.status === 401 || response.status === 403
    ? "NVIDIA rejected the API key. Check that NVIDIA_API_KEY is valid and enabled for this model."
    : response.status === 429
      ? "The NVIDIA assistant is busy right now. Please try again in a moment."
      : response.status === 404 || response.status === 400
        ? "The configured NVIDIA model was not found or is unavailable. Check NVIDIA_MODEL and your NVIDIA API access."
        : "The NVIDIA AI service is temporarily unavailable. Please try again shortly." };
  const data = await response.json();
  const message = data.choices?.[0]?.message?.content?.trim();
  return message ? { message } : { error: "I couldn't form a useful answer to that. Please try asking it another way." };
}

export async function POST(request: Request) {
  const input = await request.json().catch(() => null);
  const parsed = schema.safeParse(input);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please enter a message up to 2,000 characters." }, { status: 400 });
  }

  try {
    const nvidiaKey = process.env.NVIDIA_API_KEY;
    const geminiKey = process.env.GEMINI_API_KEY;
    const gatewayToken = request.headers.get("x-vercel-oidc-token")
      || process.env.AI_GATEWAY_API_KEY
      || process.env.VERCEL_OIDC_TOKEN;

    if (nvidiaKey) {
      const result = await askNvidia(nvidiaKey, process.env.NVIDIA_MODEL || "nvidia/nemotron-3.5-lightning-30b-a3b", parsed.data.messages);
      return result.message
        ? NextResponse.json(result)
        : NextResponse.json(result, { status: 502 });
    }

    if (geminiKey) {
      const result = await askGemini(geminiKey, process.env.GEMINI_MODEL || "gemini-3.8-flash", parsed.data.messages);
      return result.message
        ? NextResponse.json(result)
        : NextResponse.json(result, { status: 502 });
    }

    if (!gatewayToken) {
      return NextResponse.json({
        error: "The assistant is ready for Vercel AI Gateway, but this preview has no provider credential. On the live Vercel deployment, enable OIDC Tokens under Project Settings → Security. For local preview, set VERCEL_OIDC_TOKEN or GEMINI_API_KEY in .env.local.",
      }, { status: 503 });
    }

    const result = await askGateway(gatewayToken, process.env.AI_GATEWAY_MODEL || "google/gemini-3.8-flash", parsed.data.messages);
    return result.message
      ? NextResponse.json(result)
      : NextResponse.json(result, { status: 502 });
  } catch (error) {
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    return NextResponse.json({
      error: timedOut ? "That took too long. Please try a shorter question." : "The AI service is temporarily unavailable. Please try again shortly.",
    }, { status: 502 });
  }
}
