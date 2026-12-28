import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  type: z.enum(["trade", "contact"]),
  name: z.string().trim().min(2).max(160),
  email: z.string().email().max(240),
  website: z.string().optional(),
  company: z.string().max(240).optional(),
  phone: z.string().max(80).optional(),
}).passthrough();

const hits = new Map<string, { count: number; at: number }>();

function whatsappFallback(data: Record<string, unknown>) {
  const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918740072737").replace(/\D/g, "");
  const details = Object.entries(data)
    .filter(([key, value]) => key !== "website" && key !== "type" && typeof value === "string" && value.trim())
    .map(([key, value]) => `${key.replace(/([A-Z])/g, " $1").replace(/^./, (letter) => letter.toUpperCase())}: ${String(value).trim()}`);
  const text = [`Hello Grihum Earthy Studio, I would like to make a ${data.type} enquiry.`, ...details].join("\n");
  return `https://wa.me/${number}?${new URLSearchParams({ text }).toString()}`;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] || "unknown";
  const now = Date.now();
  const previous = hits.get(ip);
  if (previous && now - previous.at < 60_000 && previous.count >= 6) {
    return NextResponse.json({ error: "Please wait a moment before sending another enquiry." }, { status: 429 });
  }
  hits.set(ip, previous && now - previous.at < 60_000 ? { count: previous.count + 1, at: previous.at } : { count: 1, at: now });

  try {
    const parsed = schema.safeParse(await req.json());
    if (!parsed.success) return NextResponse.json({ error: "Please check the required fields and try again." }, { status: 400 });
    if (parsed.data.website) return NextResponse.json({ ok: true });

    const data = parsed.data;
    if (!process.env.DATABASE_URL) {
      return NextResponse.json({ ok: true, delivery: "whatsapp", whatsappUrl: whatsappFallback(data) });
    }

    const inquiry = await prisma.inquiry.create({
      data: { type: data.type, name: data.name, email: data.email, payload: JSON.parse(JSON.stringify(data)) },
    });
    if (process.env.RESEND_API_KEY && process.env.CONTACT_EMAIL) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.RESEND_FROM || "Grihum Website <onboarding@resend.dev>",
          to: process.env.CONTACT_EMAIL,
          subject: `New ${data.type} enquiry — ${data.name}`,
          text: JSON.stringify({ id: inquiry.id, ...data }, null, 2),
        }),
      });
    }
    return NextResponse.json({ ok: true, id: inquiry.id });
  } catch {
    return NextResponse.json({ error: "We couldn’t process your enquiry. Please try again shortly." }, { status: 500 });
  }
}
