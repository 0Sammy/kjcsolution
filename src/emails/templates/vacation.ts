// Schemas and Utils
import type { VacationPayload } from "../../schema.js";
import { escapeHtml } from "../../utils/format.js";



export function renderVacationEmail(data: VacationPayload) {

    const fullName = escapeHtml(data.fullName);
    const email = escapeHtml(data.email);
    const arrivalCity = escapeHtml(data.arrivalCity);
    const phone = data.phone ? escapeHtml(data.phone) : "—";
    const dob = escapeHtml(data.dateOfBirth);
    const departure = escapeHtml(data.departureDate);
    const ret = escapeHtml(data.returnDate);
    const guests = Number(data.numberOfGuests);
    const additional = escapeHtml(data.additionalInfo ?? "").replaceAll("\n", "<br/>") || "—";
    const submittedAt = new Date().toISOString();

    const subject = `Vacation Request: ${data.fullName} (${guests} guest${guests === 1 ? "" : "s"})`;

    const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:0;background:#f6f7fb;font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">
      Vacation request from ${fullName} — ${arrivalCity}
    </div>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f7fb;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="640" cellpadding="0" cellspacing="0" style="max-width:640px;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,0.08);">
            <tr>
              <td style="padding:20px 24px;background:linear-gradient(90deg,#0f172a,#1f2937);color:#fff;">
                <div style="font-size:13px;opacity:.9;">Vacation</div>
                <div style="font-size:20px;font-weight:800;margin-top:6px;">New Vacation Request</div>
              </td>
            </tr>

            <tr>
              <td style="padding:18px 24px 6px 24px;">
                <div style="font-size:13px;color:#6b7280;">
                  Submitted at <span style="font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;">${submittedAt}</span>
                </div>
              </td>
            </tr>

            <tr>
              <td style="padding:0 24px 18px 24px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
                  <tr>
                    <td style="padding:14px 14px;border-bottom:1px solid #e5e7eb;">
                      <div style="font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:.04em;">Guest</div>
                      <div style="font-size:15px;color:#111827;font-weight:700;margin-top:4px;">${fullName}</div>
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
                          <td style="width:50%;padding-left:10px;">
                            <div style="font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:.04em;">Date of Birth</div>
                            <div style="font-size:13px;color:#111827;margin-top:4px;">${dob}</div>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>

                  <tr>
                    <td style="padding:14px 14px;border-bottom:1px solid #e5e7eb;">
                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                        <tr>
                          <td style="width:50%;padding-right:10px;">
                            <div style="font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:.04em;">Arrival City</div>
                            <div style="font-size:13px;color:#111827;margin-top:4px;">${arrivalCity}</div>
                          </td>
                          <td style="width:50%;padding-left:10px;">
                            <div style="font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:.04em;">Guests</div>
                            <div style="font-size:13px;color:#111827;margin-top:4px;">${guests}</div>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>

                  <tr>
                    <td style="padding:14px 14px;border-bottom:1px solid #e5e7eb;">
                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                        <tr>
                          <td style="width:50%;padding-right:10px;">
                            <div style="font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:.04em;">Departure</div>
                            <div style="font-size:13px;color:#111827;margin-top:4px;">${departure}</div>
                          </td>
                          <td style="width:50%;padding-left:10px;">
                            <div style="font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:.04em;">Return</div>
                            <div style="font-size:13px;color:#111827;margin-top:4px;">${ret}</div>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>

                  <tr>
                    <td style="padding:16px 14px;">
                      <div style="font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:.04em;">Additional Info</div>
                      <div style="font-size:14px;line-height:1.55;color:#111827;margin-top:8px;">${additional}</div>
                    </td>
                  </tr>
                </table>

                <div style="margin-top:14px;font-size:12px;color:#6b7280;">
                  Tip: Reply to this email to respond (Reply-To will be set to the sender).
                </div>
              </td>
            </tr>

            <tr>
              <td style="padding:14px 24px 20px 24px;color:#9ca3af;font-size:12px;text-align:center;">
                Sent from your vacation form.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

    return { subject, html };
}
