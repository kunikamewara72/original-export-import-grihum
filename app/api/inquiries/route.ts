import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  type: z.enum(["trade", "contact"]),
  name: z.string().trim().min(2).max(160),
  email: z.string().trim().email().max(240),
  website: z.string().optional(),
  company: z.string().trim().max(240).optional(),
  phone: z.string().trim().max(80).optional(),
}).passthrough();

const hits = new Map<string, { count: number; at: number }>();

function formatDetails(data: Record<string, unknown>) {
  return Object.entries(data)
    .filter(([key, value]) => key !== "website" && key !== "type" && typeof value === "string" && value.trim())
    .map(([key, value]) => `${key.replace(/([A-Z])/g, " $1").replace(/^./, (letter) => letter.toUpperCase())}: ${String(value).trim()}`)
    .join("\n");
}

function notificationText(data: Record<string, unknown>) {
  return [`New ${data.type} enquiry from the Grihum website`, "", formatDetails(data)].join("\n");
}

async function sendEmail(data: Record<string, unknown>) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;
  const from = process.env.RESEND_FROM;
  if (!apiKey || !to || !from) return { configured: false, sent: false };

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to,
      reply_to: String(data.email),
      subject: `New ${data.type} enquiry — ${String(data.name)}`,
      text: notificationText(data),
    }),
    signal: AbortSignal.timeout(12_000),
  });
  return { configured: true, sent: response.ok };
}

async function sendWhatsApp(data: Record<string, unknown>) {
  const token = process.env.WHATSAPP_CLOUD_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const to = process.env.WHATSAPP_NOTIFY_TO?.replace(/\D/g, "");
  const templateName = process.env.WHATSAPP_TEMPLATE_NAME;
  if (!token || !phoneNumberId || !to || !templateName) return { configured: false, sent: false };

  const version = process.env.WHATSAPP_GRAPH_API_VERSION || "v27.0";
  const response = await fetch(`https://graph.facebook.com/${version}/${phoneNumberId}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to,
      type: "template",
      template: {
        name: templateName,
        language: { code: process.env.WHATSAPP_TEMPLATE_LANGUAGE || "en_US" },
        components: [{ type: "body", parameters: [{ type: "text", text: notificationText(data).slice(0, 900) }] }],
      },
    }),
    signal: AbortSignal.timeout(12_000),
  });
  return { configured: true, sent: response.ok };
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] || "unknown";
  const now = Date.now();
  const previous = hits.get(ip);
  if (previous && now - previous.at < 60_000 && previous.count >= 6) {
    return NextResponse.json({ error: "Please wait a moment before sending another enquiry." }, { status: 429 });
  }
  hits.set(ip, previous && now - previous.at < 60_000 ? { count: previous.count + 1, at: now } : { count: 1, at: now });

  try {
    const parsed = schema.safeParse(await req.json());
    if (!parsed.success) return NextResponse.json({ error: "Please check the required fields and try again." }, { status: 400 });
    if (parsed.data.website) return NextResponse.json({ ok: true });

    const data = parsed.data as Record<string, unknown>;
    if (process.env.DATABASE_URL) {
      try {
        await prisma.inquiry.create({
          data: { type: String(data.type), name: String(data.name), email: String(data.email), payload: JSON.parse(JSON.stringify(data)) },
        });
      } catch {
        // Notification delivery remains available when optional inquiry storage is offline.
      }
    }

    const [emailResult, whatsappResult] = await Promise.allSettled([sendEmail(data), sendWhatsApp(data)]);
    const email = emailResult.status === "fulfilled" ? emailResult.value : { configured: true, sent: false };
    const whatsapp = whatsappResult.status === "fulfilled" ? whatsappResult.value : { configured: true, sent: false };

    const channels = { email: email.sent, whatsapp: whatsapp.sent };
    if (email.sent && whatsapp.sent) return NextResponse.json({ ok: true, channels });

    const missing = [!email.configured && "email", !whatsapp.configured && "WhatsApp"].filter(Boolean);
    const failed = [email.configured && !email.sent && "email", whatsapp.configured && !whatsapp.sent && "WhatsApp"].filter(Boolean);
    const details = missing.length ? `Notification setup is incomplete for ${missing.join(" and ")}.` : `We could not deliver the enquiry to ${failed.join(" and ")}.`;
    return NextResponse.json({ ok: false, channels, error: `${details} You can use the direct contact options below.` }, { status: 503 });
  } catch {
    return NextResponse.json({ ok: false, error: "We could not process your enquiry. Please use one of the direct contact options below." }, { status: 500 });
  }
}
