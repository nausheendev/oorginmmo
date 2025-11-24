import nodemailer from "nodemailer";
import type { EmailSettings, EmailTemplate } from "@shared/schema";

interface EmailVariables {
  [key: string]: string;
}

function replaceVariables(content: string, variables: EmailVariables): string {
  let result = content;
  for (const [key, value] of Object.entries(variables)) {
    result = result.replace(new RegExp(`{{${key}}}`, 'g'), value);
  }
  return result;
}

export async function sendEmail(
  settings: EmailSettings,
  template: EmailTemplate,
  to: string,
  variables: EmailVariables
): Promise<void> {
  const transporter = nodemailer.createTransporter({
    host: settings.smtpHost,
    port: settings.smtpPort,
    secure: settings.smtpPort === 465,
    auth: {
      user: settings.smtpUsername,
      pass: settings.smtpPassword,
    },
  });

  const subject = replaceVariables(template.subject, variables);
  const htmlBody = replaceVariables(template.htmlBody, variables);
  const textBody = template.textBody
    ? replaceVariables(template.textBody, variables)
    : undefined;

  await transporter.sendMail({
    from: `"${settings.fromName}" <${settings.fromEmail}>`,
    to,
    subject,
    text: textBody,
    html: htmlBody,
  });
}

export async function sendOTPEmail(
  settings: EmailSettings,
  to: string,
  otp: string,
  name?: string
): Promise<void> {
  const transporter = nodemailer.createTransporter({
    host: settings.smtpHost,
    port: settings.smtpPort,
    secure: settings.smtpPort === 465,
    auth: {
      user: settings.smtpUsername,
      pass: settings.smtpPassword,
    },
  });

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .otp-code { background: white; border: 2px dashed #667eea; padding: 20px; text-align: center; font-size: 32px; font-weight: bold; letter-spacing: 5px; margin: 20px 0; border-radius: 8px; }
        .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Email Verification</h1>
        </div>
        <div class="content">
          <p>Hello${name ? ` ${name}` : ''},</p>
          <p>Thank you for signing up for Oorgin! Please use the following One-Time Password (OTP) to verify your email address:</p>
          <div class="otp-code">${otp}</div>
          <p>This OTP will expire in 10 minutes. If you didn't request this verification, please ignore this email.</p>
          <p>Best regards,<br>The Oorgin Team</p>
        </div>
        <div class="footer">
          <p>This is an automated email. Please do not reply to this message.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  await transporter.sendMail({
    from: `"${settings.fromName}" <${settings.fromEmail}>`,
    to,
    subject: 'Verify Your Email - Oorgin',
    html: htmlContent,
    text: `Your OTP for email verification is: ${otp}. This OTP will expire in 10 minutes.`,
  });
}
