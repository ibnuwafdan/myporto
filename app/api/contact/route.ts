import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "Semua kolom wajib diisi." },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `[Portfolio] Pesan Baru dari ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #020617; color: #e2e8f0; padding: 32px; border-radius: 12px; border: 1px solid #1e293b;">
          <h2 style="color: #06b6d4; margin-bottom: 4px;">Pesan Baru dari Portfolio</h2>
          <p style="color: #64748b; font-size: 14px; margin-top: 0;">Seseorang menghubungi kamu melalui formulir kontak.</p>
          <hr style="border-color: #1e293b; margin: 24px 0;" />
          <table style="width: 100%;">
            <tr>
              <td style="color: #94a3b8; font-size: 13px; padding-bottom: 8px; width: 120px;">Nama</td>
              <td style="color: #e2e8f0; font-weight: bold;">${name}</td>
            </tr>
            <tr>
              <td style="color: #94a3b8; font-size: 13px; padding-bottom: 8px;">Email</td>
              <td><a href="mailto:${email}" style="color: #06b6d4;">${email}</a></td>
            </tr>
          </table>
          <hr style="border-color: #1e293b; margin: 24px 0;" />
          <p style="color: #94a3b8; font-size: 13px; margin-bottom: 8px;">Pesan:</p>
          <div style="background: #0f172a; padding: 16px; border-radius: 8px; border-left: 3px solid #06b6d4; color: #e2e8f0; line-height: 1.6;">
            ${message.replace(/\n/g, "<br />")}
          </div>
          <p style="color: #475569; font-size: 12px; margin-top: 32px;">Balas email ini untuk merespons langsung ke pengirim.</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email send error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal mengirim pesan. Coba lagi nanti." },
      { status: 500 }
    );
  }
}
