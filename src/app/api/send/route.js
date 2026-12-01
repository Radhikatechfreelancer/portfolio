import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const fail = (error, status) => NextResponse.json({ error }, { status });

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return fail("Invalid request", 400);
  }
  const [email, subject, message] = ["email", "subject", "message"].map((k) =>
    typeof body?.[k] === "string" ? body[k].trim() : ""
  );
  const ok =
    /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email) &&
    email.length <= 200 &&
    subject && subject.length <= 150 && !/[\r\n]/.test(subject) &&
    message && message.length <= 5000;
  if (!ok) return fail("Please check the form", 400);

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) return fail("Email is not configured", 503);

  try {
    const transport = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      // Google shows app passwords in groups of four; the spaces are not part of it.
      auth: { user, pass: pass.replace(/\s/g, "") },
    });
    await transport.sendMail({
      from: { name: "Portfolio contact form", address: user },
      // Only ever to our own inbox: the visitor's address is untrusted input.
      to: user,
      replyTo: email,
      subject: `Portfolio: ${subject}`,
      text: `From: ${email}\n\n${message}`,
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[contact] send failed:", e?.code || "unknown");
    return fail("Could not send", 502);
  }
}
