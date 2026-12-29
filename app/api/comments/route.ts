import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import { rateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export interface GuestbookComment {
  id: string;
  name: string;
  role: string;
  message: string;
  created_at: string;
}

const COMMENTS_JSON_PATH = path.join(process.cwd(), "data", "comments.json");

let memoryComments: GuestbookComment[] = [];

const commentSchema = z.object({
  name: z.string().trim().min(1).max(80).regex(/^[^\r\n]+$/),
  role: z.string().trim().max(80).regex(/^[^\r\n]*$/).optional().default(""),
  message: z.string().trim().min(2).max(500),
});

async function readComments(): Promise<GuestbookComment[]> {
  try {
    const raw = await readFile(COMMENTS_JSON_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      memoryComments = parsed as GuestbookComment[];
      return memoryComments;
    }
  } catch {
    // Fallback to in-memory store
  }
  return memoryComments;
}

export async function GET() {
  const comments = await readComments();
  return NextResponse.json({ success: true, data: comments });
}

export async function POST(request: Request) {
  const headersList = await headers();
  const forwarded = headersList.get("x-forwarded-for");
  const ip = forwarded ? forwarded.split(",")[0].trim() : "unknown";

  const { success, resetAt } = rateLimit(`comment:${ip}`, {
    limit: 5,
    windowMs: 10 * 60 * 1000,
  });

  if (!success) {
    const retryAfterSec = Math.ceil((resetAt - Date.now()) / 1000);
    return NextResponse.json(
      {
        success: false,
        error: `Terlalu banyak komentar dalam waktu singkat. Coba lagi dalam ${Math.ceil(retryAfterSec / 60)} menit.`,
      },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Format komentar tidak valid." },
      { status: 400 },
    );
  }

  const parsed = commentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: "Periksa nama dan isi komentar Anda (minimal 2 karakter)." },
      { status: 400 },
    );
  }

  const existing = await readComments();
  const newComment: GuestbookComment = {
    id: crypto.randomUUID(),
    name: parsed.data.name,
    role: parsed.data.role || "Pengunjung",
    message: parsed.data.message,
    created_at: new Date().toISOString(),
  };

  const updated = [newComment, ...existing].slice(0, 100);
  memoryComments = updated;

  try {
    await writeFile(COMMENTS_JSON_PATH, `${JSON.stringify(updated, null, 2)}\n`, "utf-8");
  } catch {
    // Read-only filesystem fallback still keeps memoryComments updated for current runtime.
  }

  return NextResponse.json({ success: true, data: newComment }, { status: 201 });
}
