// Schema and Utils
import type { ContactPayload } from "../../schema.js";
import { escapeHtml } from "../../utils/format.js";

export function renderContactEmail(data: ContactPayload) {

    const name = escapeHtml(data.name);
    const email = escapeHtml(data.email);
    const service = escapeHtml(data.service);
    const message = escapeHtml(data.message).replaceAll("\n", "<br/>");
    const phone = data.phone ? escapeHtml(data.phone) : "—";
    const submittedAt = new Date().toISOString();

    const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>New Contact Form Submission</title>
  </head>
  <body style="margin:0;padding:0;background:#f6f7fb;font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;">
    <!-- Preheader (hidden) -->
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">
      New message from ${name}: Regarding ${service.toUpperCase()}
    </div>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f7fb;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,0.08);">
            <tr>
              <td style="padding:20px 24px;background:linear-gradient(90deg,#111827,#1f2937);color:#ffffff;">
                <div style="font-size:14px;opacity:0.9;">Website Contact</div>
                <div style="font-size:20px;font-weight:700;margin-top:6px;">New Message Received</div>
              </td>
            </tr>

            <tr>
              <td style="padding:22px 24px 8px 24px;">
                <div style="font-size:16px;font-weight:700;color:#111827;">${service.toUpperCase()}</div>
                <div style="font-size:13px;color:#6b7280;margin-top:6px;">
                  Submitted at <span style="font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;">${submittedAt}</span>
                </div>
              </td>
            </tr>

            <tr>
              <td style="padding:0 24px 18px 24px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e5e7eb;border-radius:12px;">
                  <tr>
                    <td style="padding:14px 14px;border-bottom:1px solid #e5e7eb;">
                      <div style="font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:.04em;">From</div>
                      <div style="font-size:14px;color:#111827;margin-top:4px;font-weight:600;">${name}</div>
                      <div style="font-size:13px;color:#374151;margin-top:2px;">
                        <a href="mailto:${email}" style="color:#2563eb;text-decoration:none;">${email}</a>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:14px 14px;border-bottom:1px solid #e5e7eb;">
                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                        <tr>
                          <td style="width:50%;padding-right:10px;">
                            <div style="font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:.04em;">Phone</div>
                            <div style="font-size:13px;color:#111827;margin-top:4px;">${phone}</div>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:16px 14px;">
                      <div style="font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:.04em;">Message</div>
                      <div style="font-size:14px;line-height:1.55;color:#111827;margin-top:8px;">${message}</div>
                    </td>
                  </tr>
                </table>

                <div style="margin-top:14px;font-size:12px;color:#6b7280;">
                  Tip: hit “Reply” to respond to ${name}. (If your email client doesn’t set reply-to, use the email link above.)
                </div>
              </td>
            </tr>

            <tr>
              <td style="padding:14px 24px 20px 24px;color:#9ca3af;font-size:12px;text-align:center;">
                This email was sent from your website contact form.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

    return { subject: `Contact: ${data.service}`, html };
}