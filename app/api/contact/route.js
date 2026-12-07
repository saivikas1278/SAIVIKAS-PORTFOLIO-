import axios from "axios";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function sendTelegramMessage(token, chatId, message) {
  const url = `https://api.telegram.org/bot${token}/sendMessage`;
  try {
    const res = await axios.post(url, { text: message, chat_id: chatId }, { timeout: 8000 });
    return Boolean(res.data?.ok);
  } catch (error) {
    console.error("Telegram send error:", error.response?.data || error.message);
    return false;
  }
}

const generateEmailTemplate = (name, email, userMessage) => `
  <div style="font-family: Arial, sans-serif; color: #1e293b; padding: 24px; background-color: #f8fafc;">
    <div style="max-width: 600px; margin: auto; background-color: #ffffff; padding: 24px; border-radius: 12px; border: 1px solid #e2e8f0;">
      <h2 style="color: #7c3aed; margin-top: 0;">New Portfolio Inquiry</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Message:</strong></p>
      <blockquote style="border-left: 4px solid #7c3aed; padding-left: 12px; margin-left: 0; color: #334155;">
        ${escapeHtml(userMessage).replace(/\n/g, "<br/>")}
      </blockquote>
      <p style="font-size: 12px; color: #64748b; margin-top: 20px;">Reply directly to respond to ${escapeHtml(name)}.</p>
    </div>
  </div>
`;

async function sendEmail({ name, email, message: userMessage }, plainText) {
  const user = process.env.EMAIL_ADDRESS;
  const pass = process.env.GMAIL_PASSKEY;
  if (!user || !pass) return { attempted: false, ok: false };

  const transporter = nodemailer.createTransport({
    service: "gmail",
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: { user, pass },
  });

  try {
    await transporter.sendMail({
      from: `Portfolio Contact <${user}>`,
      to: user,
      subject: `Portfolio Message from ${name}`,
      text: plainText,
      html: generateEmailTemplate(name, email, userMessage),
      replyTo: email,
    });
    return { attempted: true, ok: true };
  } catch (error) {
    console.error("Email send error:", error.message);
    return { attempted: true, ok: false };
  }
}

export async function POST(request) {
  try {
    const payload = await request.json();
    const name = String(payload?.name || "").trim();
    const email = String(payload?.email || "").trim();
    const userMessage = String(payload?.message || "").trim();

    if (!name || !email || !userMessage) {
      return NextResponse.json(
        { success: false, message: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    const hasEmailConfig = Boolean(process.env.EMAIL_ADDRESS && process.env.GMAIL_PASSKEY);
    const hasTelegramConfig = Boolean(token && chatId);

    if (!hasEmailConfig && !hasTelegramConfig) {
      return NextResponse.json(
        {
          success: false,
          fallbackMailto: true,
          message: "Direct email client fallback ready — server mail credentials are not configured yet.",
        },
        { status: 503 }
      );
    }

    const plainText = `New message from ${name}\nEmail: ${email}\n\n${userMessage}`;
    const results = [];

    if (hasTelegramConfig) {
      results.push(await sendTelegramMessage(token, chatId, plainText));
    }
    if (hasEmailConfig) {
      const emailRes = await sendEmail({ name, email, message: userMessage }, plainText);
      results.push(emailRes.ok);
    }

    if (results.some(Boolean)) {
      return NextResponse.json(
        { success: true, message: "Message delivered successfully!" },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        fallbackMailto: true,
        message: "Delivery failed on server; please use the direct email option.",
      },
      { status: 502 }
    );
  } catch (error) {
    console.error("API Error:", error.message);
    return NextResponse.json(
      { success: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }
}
