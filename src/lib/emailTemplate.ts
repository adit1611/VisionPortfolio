interface ContactEmailPayload {
  name: string
  email: string
  socialmedia?: string
  message: string
  domain: string
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export function buildContactEmail({
  name,
  email,
  socialmedia,
  message,
  domain,
}: ContactEmailPayload) {
  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safeSocial = escapeHtml(socialmedia?.trim() || 'Not provided')
  const safeMessage = escapeHtml(message)
  const safeDomain = escapeHtml(domain)

  const submittedAt = new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  }).format(new Date())

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Portfolio Query</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #0f172a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #f1f5f9; padding: 32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width: 600px; background-color: #ffffff; border-radius: 14px; overflow: hidden; border: 1px solid #e2e8f0;">
          <tr>
            <td style="background-color: #0f172a; padding: 28px 32px; border-bottom: 3px solid #f43f5e;">
              <span style="display: inline-block; background-color: rgba(244, 63, 94, 0.18); color: #fda4af; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; border: 1px solid rgba(253, 164, 175, 0.35);">
                Portfolio Query
              </span>
              <h1 style="margin: 12px 0 4px 0; font-size: 22px; line-height: 1.3; font-weight: 700; color: #f8fafc;">
                New Message from ${safeName}
              </h1>
              <p style="margin: 0; font-size: 13px; color: #94a3b8;">
                Submitted via ${safeDomain} &bull; ${submittedAt} IST
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding: 24px 32px 8px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px;">
                <tr>
                  <td style="padding: 12px 16px; border-bottom: 1px solid #e2e8f0; width: 110px; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; color: #64748b;">
                    Name
                  </td>
                  <td style="padding: 12px 16px; border-bottom: 1px solid #e2e8f0; font-size: 14px; font-weight: 600; color: #0f172a;">
                    ${safeName}
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 16px; border-bottom: 1px solid #e2e8f0; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; color: #64748b;">
                    Email
                  </td>
                  <td style="padding: 12px 16px; border-bottom: 1px solid #e2e8f0; font-size: 14px;">
                    <a href="mailto:${safeEmail}" style="color: #e11d48; text-decoration: none; font-weight: 500;">
                      ${safeEmail}
                    </a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 16px; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; color: #64748b;">
                    Social / Connect
                  </td>
                  <td style="padding: 12px 16px; font-size: 14px; color: #1e293b;">
                    ${safeSocial}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding: 16px 32px 24px 32px;">
              <p style="margin: 0 0 8px 0; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; color: #64748b;">
                Query / Message
              </p>
              <div style="background-color: #ffffff; border-left: 3px solid #f43f5e; padding: 12px 16px; font-size: 15px; line-height: 1.65; color: #1e293b; white-space: pre-line; word-break: break-word;">${safeMessage}</div>
            </td>
          </tr>

          <tr>
            <td style="padding: 0 32px 32px 32px;">
              <a href="mailto:${safeEmail}?subject=Re:%20Portfolio%20Query" style="display: inline-block; background-color: #f43f5e; color: #ffffff; font-size: 14px; font-weight: 600; text-decoration: none; padding: 12px 22px; border-radius: 8px;">
                Reply to ${safeName}
              </a>
            </td>
          </tr>

          <tr>
            <td style="background-color: #f8fafc; padding: 16px 32px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b; text-align: center;">
              Sent from your portfolio contact form at <strong>${safeDomain}</strong>.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`

  const text = [
    `New Portfolio Query from ${name}`,
    `Email: ${email}`,
    `Social / Connect: ${socialmedia?.trim() || 'Not provided'}`,
    `Submitted: ${submittedAt} IST (${domain})`,
    '',
    'Message:',
    message,
  ].join('\n')

  return { html, text }
}