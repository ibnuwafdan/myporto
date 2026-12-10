import { NextResponse } from "next/server";
import { headers } from "next/headers";
import nodemailer from "nodemailer";
import { z } from "zod";
import { rateLimit } from "@/lib/rate-limit";

const contactMessageSchema = z.object({
  name: z.string().trim().min(1).max(100).regex(/^[^\r\n]+$/),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(1).max(5000),
});

const htmlEscapes: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => htmlEscapes[character]);
}

export async function POST(request: Request) {
  // ---- Rate limiting: max 3 requests per 10 minutes per IP ----
  const headersList = await headers();
  const forwarded = headersList.get("x-forwarded-for");
  const ip = forwarded ? forwarded.split(",")[0].trim() : "unknown";

  const { success, remaining, resetAt } = rateLimit(ip, {
    limit: 3,
    windowMs: 10 * 60 * 1000, // 10 minutes
  });

  if (!success) {
    const retryAfterSec = Math.ceil((resetAt - Date.now()) / 1000);
    return NextResponse.json(
      {
        success: false,
        error: `Terlalu banyak permintaan. Silakan coba lagi dalam ${Math.ceil(retryAfterSec / 60)} menit.`,
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(retryAfterSec),
          "X-RateLimit-Limit": "3",
          "X-RateLimit-Remaining": "0",
        },
      },
    );
  }
  // ---- End rate limiting ----

  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, error: "Format pesan tidak valid." },
        { status: 400 },
      );
    }

    const parsedBody = contactMessageSchema.safeParse(body);
    if (!parsedBody.success) {
      return NextResponse.json(
        { success: false, error: "Periksa nama, alamat email, dan isi pesan Anda." },
        { status: 400 },
      );
    }

    const { name, email, message } = parsedBody.data;
    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;
    if (!emailUser || !emailPass) {
      return NextResponse.json(
        { success: false, error: "Form kontak sementara tidak tersedia." },
        { status: 503 },
      );
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br />");
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${emailUser}>`,
      to: emailUser,
      replyTo: email,
      subject: `[Portfolio] Pesan Baru dari ${name}`,
      text: `Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #fffaf2; color: #26322f; padding: 32px; border-radius: 12px; border: 1px solid #e1d1ba;">
          <h2 style="color: #b65438; margin-bottom: 4px;">Pesan Baru dari Portfolio</h2>
          <p style="color: #606b63; font-size: 14px; margin-top: 0;">Seseorang menghubungi kamu melalui formulir kontak.</p>
          <hr style="border-color: #e1d1ba; margin: 24px 0;" />
          <table style="width: 100%;">
            <tr>
              <td style="color: #606b63; font-size: 13px; padding-bottom: 8px; width: 120px;">Nama</td>
              <td style="color: #26322f; font-weight: bold;">${safeName}</td>
            </tr>
            <tr>
              <td style="color: #606b63; font-size: 13px; padding-bottom: 8px;">Email</td>
              <td><a href="mailto:${safeEmail}" style="color: #2c756d;">${safeEmail}</a></td>
            </tr>
          </table>
          <hr style="border-color: #e1d1ba; margin: 24px 0;" />
          <p style="color: #606b63; font-size: 13px; margin-bottom: 8px;">Pesan:</p>
          <div style="background: #f1e8d9; padding: 16px; border-radius: 8px; border-left: 3px solid #b65438; color: #26322f; line-height: 1.6;">
            ${safeMessage}
          </div>
          <p style="color: #606b63; font-size: 12px; margin-top: 32px;">Balas email ini untuk merespons langsung ke pengirim.</p>
        </div>
      `,
    });

    return NextResponse.json(
      { success: true },
      { headers: { "X-RateLimit-Remaining": String(remaining) } },
    );
  } catch (error) {
    console.error("Email send error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal mengirim pesan. Coba lagi nanti." },
      { status: 500 }
    );
  }
}
