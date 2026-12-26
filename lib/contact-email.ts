/**
 * Editorial HTML + plain-text email builder for inquiries sent from aaeyron.tech/contact.
 * Uses table-based layout and inline styles so Gmail (desktop, mobile, web) renders it cleanly
 * with the same warm off-white, sharp-cornered drafting aesthetic as the portfolio.
 */

export type ContactInquiry = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  receivedAt?: Date;
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/** Prevent header injection in email subjects and addresses. */
export const sanitizeHeader = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

const formatManilaDate = (date: Date) =>
  new Intl.DateTimeFormat("en-PH", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Manila",
  }).format(date) + " PHT";

export function buildContactEmail(inquiry: ContactInquiry): {
  subject: string;
  html: string;
  text: string;
} {
  const firstName = inquiry.firstName.trim();
  const lastName = inquiry.lastName.trim();
  const fullName = `${firstName} ${lastName}`.trim();
  const email = sanitizeHeader(inquiry.email);
  const phone = inquiry.phone.trim() || "Not provided";
  const topic = sanitizeHeader(inquiry.subject);
  const message = inquiry.message.trim();
  const timestamp = formatManilaDate(inquiry.receivedAt ?? new Date());

  const subject = `New inquiry from ${sanitizeHeader(fullName)} — ${topic}`;
  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Re: ${topic}`)}`;

  const safeFullName = escapeHtml(fullName);
  const safeFirstName = escapeHtml(firstName || "Sender");
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone);
  const safeTopic = escapeHtml(topic);
  const safeTimestamp = escapeHtml(timestamp);
  const safeMessageHtml = escapeHtml(message)
    .split(/\n{2,}/)
    .map((p) => `<p style="margin:0 0 14px 0;">${p.replace(/\n/g, "<br />")}</p>`)
    .join("");

  const sans = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
  const mono = "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace";

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${safeTopic}</title>
  </head>
  <body style="margin:0; padding:0; background-color:#f5f4f0; color:#171716; font-family:${sans}; -webkit-font-smoothing:antialiased;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f5f4f0; padding:32px 16px;">
      <tr>
        <td align="center">
          <!-- Main letter sheet -->
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px; background-color:#fbfbf9; border:1px solid #dcd9d1; border-top:3px solid #171716;">

            <!-- Letterhead -->
            <tr>
              <td style="padding:24px 32px 18px 32px; border-bottom:1px solid #dcd9d1;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td align="left" valign="middle" style="font-family:${sans}; font-size:18px; font-weight:700; letter-spacing:-0.03em; color:#171716;">
                      Aaeyron<span style="display:inline-block; width:6px; height:6px; background-color:#2f62f2; border-radius:999px; margin-left:6px; vertical-align:middle;"></span>
                    </td>
                    <td align="right" valign="middle" style="font-family:${mono}; font-size:11px; letter-spacing:0.08em; text-transform:uppercase; color:#5b5953;">
                      New Inquiry &middot; aaeyron.tech
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Subject & Date -->
            <tr>
              <td style="padding:28px 32px 20px 32px;">
                <p style="margin:0 0 8px 0; font-family:${mono}; font-size:11px; letter-spacing:0.08em; text-transform:uppercase; color:#5b5953;">
                  Subject
                </p>
                <h1 style="margin:0; font-family:${sans}; font-size:22px; font-weight:700; line-height:1.25; letter-spacing:-0.025em; color:#171716;">
                  ${safeTopic}
                </h1>
                <p style="margin:10px 0 0 0; font-family:${mono}; font-size:11px; color:#5b5953;">
                  Received ${safeTimestamp}
                </p>
              </td>
            </tr>

            <!-- Sender details box -->
            <tr>
              <td style="padding:0 32px 24px 32px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f5f4f0; border:1px solid #dcd9d1;">
                  <tr>
                    <td style="padding:16px 20px;">
                      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                        <tr>
                          <td width="76" valign="top" style="padding:4px 0; font-family:${mono}; font-size:11px; letter-spacing:0.08em; text-transform:uppercase; color:#5b5953;">
                            From
                          </td>
                          <td valign="top" style="padding:4px 0; font-family:${sans}; font-size:14px; font-weight:600; color:#171716;">
                            ${safeFullName}
                          </td>
                        </tr>
                        <tr>
                          <td width="76" valign="top" style="padding:4px 0; font-family:${mono}; font-size:11px; letter-spacing:0.08em; text-transform:uppercase; color:#5b5953;">
                            Email
                          </td>
                          <td valign="top" style="padding:4px 0; font-family:${sans}; font-size:14px; color:#171716;">
                            <a href="mailto:${safeEmail}" style="color:#171716; text-decoration:underline;">${safeEmail}</a>
                          </td>
                        </tr>
                        <tr>
                          <td width="76" valign="top" style="padding:4px 0; font-family:${mono}; font-size:11px; letter-spacing:0.08em; text-transform:uppercase; color:#5b5953;">
                            Phone
                          </td>
                          <td valign="top" style="padding:4px 0; font-family:${sans}; font-size:14px; color:#5b5953;">
                            ${safePhone}
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Letter body -->
            <tr>
              <td style="padding:0 32px 28px 32px;">
                <p style="margin:0 0 12px 0; font-family:${mono}; font-size:11px; letter-spacing:0.08em; text-transform:uppercase; color:#5b5953;">
                  Message
                </p>
                <div style="border-left:2px solid #171716; padding:2px 0 2px 18px; font-family:${sans}; font-size:15px; line-height:1.75; color:#171716;">
                  ${safeMessageHtml}
                </div>
              </td>
            </tr>

            <!-- Reply CTA -->
            <tr>
              <td style="padding:4px 32px 30px 32px;">
                <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td style="background-color:#171716;">
                      <a href="${replyHref}" style="display:inline-block; padding:12px 22px; font-family:${sans}; font-size:14px; font-weight:600; color:#fbfbf9; text-decoration:none; letter-spacing:0.01em;">
                        Reply to ${safeFirstName} &rarr;
                      </a>
                    </td>
                  </tr>
                </table>
                <p style="margin:12px 0 0 0; font-family:${sans}; font-size:12px; color:#5b5953;">
                  You can also hit Reply directly in Gmail. Reply-To is already set to ${safeEmail}.
                </p>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding:16px 32px; background-color:#eeede8; border-top:1px solid #dcd9d1; font-family:${mono}; font-size:11px; color:#5b5953;">
                Sent via aaeyron.tech/contact &middot; Davao City, Philippines
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = [
    "NEW INQUIRY — AAEYRON.TECH",
    "========================================",
    `Subject: ${topic}`,
    `Received: ${timestamp}`,
    "",
    `From: ${fullName}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    "",
    "MESSAGE",
    "----------------------------------------",
    message,
    "----------------------------------------",
    "Sent via aaeyron.tech/contact",
  ].join("\n");

  return { subject, html, text };
}
