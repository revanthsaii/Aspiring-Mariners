import nodemailer from "nodemailer";

interface SendEnquiryNotificationParams {
  enquiryId: string;
  fullName: string;
  phoneNumber: string;
  careerPathway: string;
  submittedAt: Date;
}

export async function sendEnquiryNotificationEmail(params: SendEnquiryNotificationParams): Promise<{ success: boolean; messageId?: string }> {
  const businessEmail = process.env.BUSINESS_NOTIFICATION_EMAIL || "admissions@aspiringmariners.com";
  const fromAddress = process.env.EMAIL_FROM_ADDRESS || "Aspiring Mariners <no-reply@aspiringmariners.com>";

  // HTML content for official team notification
  const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="utf-8">
      <title>New Merchant Navy Guidance Enquiry</title>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #1F2D3A; background-color: #F4F7F9; margin: 0; padding: 24px; }
        .card { background-color: #FFFFFF; border: 1px solid #DCE3E8; border-radius: 12px; padding: 32px; max-width: 600px; margin: 0 auto; box-shadow: 0 2px 4px rgba(0,0,0,0.04); }
        .header { border-bottom: 2px solid #102C46; padding-bottom: 16px; margin-bottom: 24px; }
        h1 { color: #102C46; font-size: 20px; margin: 0; }
        .meta { color: #4F6375; font-size: 14px; margin-top: 4px; }
        .field { margin-bottom: 16px; }
        .label { font-size: 12px; text-transform: uppercase; color: #4F6375; letter-spacing: 0.5px; font-weight: 600; }
        .value { font-size: 16px; color: #102C46; font-weight: 600; margin-top: 4px; }
        .badge { display: inline-block; background-color: #F4F7F9; border: 1px solid #DCE3E8; padding: 4px 10px; border-radius: 6px; font-size: 14px; color: #1D587A; font-weight: 600; }
        .footer { margin-top: 32px; padding-top: 16px; border-top: 1px solid #DCE3E8; font-size: 12px; color: #4F6375; text-align: center; }
      </style>
    </head>
    <body>
      <div class="card">
        <div class="header">
          <h1>New Student Enquiry Received</h1>
          <div class="meta">Aspiring Mariners — Guidance &amp; Admission Portal</div>
        </div>

        <div class="field">
          <div class="label">Candidate Name</div>
          <div class="value">${escapeHtml(params.fullName)}</div>
        </div>

        <div class="field">
          <div class="label">Contact Phone Number</div>
          <div class="value">${escapeHtml(params.phoneNumber)}</div>
        </div>

        <div class="field">
          <div class="label">Interested Career Pathway</div>
          <div class="value"><span class="badge">${escapeHtml(params.careerPathway)}</span></div>
        </div>

        <div class="field">
          <div class="label">Timestamp</div>
          <div class="value" style="font-weight: 400; font-size: 14px;">${params.submittedAt.toISOString()}</div>
        </div>

        <div class="footer">
          This is an automated notification from the Aspiring Mariners website enquiry system.
        </div>
      </div>
    </body>
    </html>
  `;

  // Text content fallback
  const textContent = `
New Merchant Navy Guidance Enquiry Received:

Full Name: ${params.fullName}
Phone Number: ${params.phoneNumber}
Interested Career Pathway: ${params.careerPathway}
Timestamp: ${params.submittedAt.toISOString()}

Reference ID: ${params.enquiryId}
  `.trim();

  // If SMTP credentials are configured, send email via Nodemailer
  if (
    process.env.EMAIL_SERVER_HOST &&
    process.env.EMAIL_SERVER_USER &&
    process.env.EMAIL_SERVER_PASSWORD
  ) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_SERVER_HOST,
        port: parseInt(process.env.EMAIL_SERVER_PORT || "587", 10),
        secure: process.env.EMAIL_SERVER_PORT === "465",
        auth: {
          user: process.env.EMAIL_SERVER_USER,
          pass: process.env.EMAIL_SERVER_PASSWORD,
        },
      });

      const info = await transporter.sendMail({
        from: fromAddress,
        to: businessEmail,
        subject: `[New Enquiry] ${params.fullName} - ${params.careerPathway}`,
        text: textContent,
        html: htmlContent,
      });

      return { success: true, messageId: info.messageId };
    } catch (error) {
      console.error("[Email Dispatch Error] Failed to send email via SMTP:", error);
      return { success: false };
    }
  }

  // Graceful stub for local development without SMTP credentials
  console.log(`[Email Dispatch Simulation] Notification queued for ${businessEmail}:\n${textContent}`);
  return { success: true, messageId: `mock-${Date.now()}` };
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
