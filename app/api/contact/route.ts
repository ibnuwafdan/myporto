import { NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";

const contactSchema = z.object({
  name: z.string().min(2, "Nama terlalu pendek").max(255),
  email: z.string().email("Format email tidak valid"),
  message: z.string().min(10, "Pesan minimal 10 karakter"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validatedData = contactSchema.parse(body);

    const newMessage = await prisma.contactMessage.create({
      data: {
        sender_name: validatedData.name,
        sender_email: validatedData.email,
        message_content: validatedData.message,
      },
    });

    return NextResponse.json(
      { success: true, message: "Pesan terkirim", data: newMessage },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.issues }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}
