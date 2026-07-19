import nodemailer from "nodemailer";
import twilio from "twilio";
import type { AlertLevel } from "@/lib/ai-service";

let transporter: nodemailer.Transporter | null = null;

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT ?? 465),
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_APP_PASSWORD,
      },
    });
  }
  return transporter;
}

export async function sendAlertEmail({
  to,
  horseName,
  niveau,
}: {
  to: string;
  horseName: string;
  niveau: AlertLevel;
}) {
  const subject =
    niveau === "ALERTE"
      ? `Alerte — ${horseName} montre un comportement anormal`
      : `Surveillance — ${horseName} à surveiller`;

  const body =
    niveau === "ALERTE"
      ? `${horseName} montre un comportement anormal pouvant indiquer une blessure ou des symptômes de colique. Merci de vérifier immédiatement.`
      : `${horseName} montre des signes qui méritent une surveillance rapprochée. Pas d'urgence immédiate, mais restez attentif.`;

  await getTransporter().sendMail({
    from: process.env.SMTP_FROM,
    to,
    subject,
    text: body,
  });
}

let twilioClient: ReturnType<typeof twilio> | null = null;

function getTwilioClient() {
  if (!twilioClient) {
    twilioClient = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
  }
  return twilioClient;
}

export async function sendAlertSms({ to, horseName }: { to: string; horseName: string }) {
  const message = `تنبيه: الحصان ${horseName} يُظهر سلوكًا غير طبيعي، قد يعاني من إصابة أو أعراض مغص. يرجى التحقق فورًا.`;

  await getTwilioClient().messages.create({
    to,
    from: process.env.TWILIO_FROM_NUMBER,
    body: message,
  });
}
