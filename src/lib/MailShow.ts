export interface ContactPayload {
  name: string;
  email: string;
  socialmedia?: string;
  message: string;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function sendMailjetEmail({
  name,
  email,
  socialmedia,
  message,
}: ContactPayload) {
  const publicKey = process.env.METJET_APIKEY_PUBLIC;
  const privateKey = process.env.METJET_APIKEY_PRIVATE;
  const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL;

  if (!publicKey || !privateKey || !receiverEmail) {
    throw new Error("Missing Mailjet or receiver environment variables");
  }

  const credentials = Buffer.from(`${publicKey}:${privateKey}`).toString("base64");

  const cleanName = name.replace(/[\r\n]+/g, " ").trim();
  const cleanEmail = email.trim();
  const cleanSocial = socialmedia?.trim() || "";
  const cleanMessage = message.trim();

  const safeName = escapeHtml(cleanName);
  const safeEmail = escapeHtml(cleanEmail);
  const safeSocial = escapeHtml(cleanSocial);
  const safeMessageHtml = escapeHtml(cleanMessage).replace(/\r?\n/g, "<br />");

  const textParts = [
    `Name: ${cleanName}`,
    `Email: ${cleanEmail}`,
    cleanSocial ? `Social Media: ${cleanSocial}` : null,
    "",
    "Message:",
    cleanMessage,
  ].filter((line): line is string => line !== null);

  const res = await fetch("https://api.mailjet.com/v3.1/send", {
    method: "POST",
    headers: {
      Authorization: `Basic ${credentials}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      Messages: [
        {
          From: {
            Email: "contact@firestar16aditya99.dpdns.org",
            Name: "Aditya Portfolio",
          },
          To: [
            {
              Email: receiverEmail,
              Name: "Aditya",
            },
          ],
          ReplyTo: {
            Email: cleanEmail,
            Name: cleanName,
          },
          Subject: `Portfolio Inquiry from ${cleanName}`,
          TextPart: textParts.join("\n"),
          HTMLPart: `
            <h3>New Portfolio Contact Query</h3>
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            ${cleanSocial ? `<p><strong>Social Media:</strong> ${safeSocial}</p>` : ""}
            <hr />
            <p>${safeMessageHtml}</p>
          `,
        },
      ],
    }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(`Mailjet HTTP ${res.status}: ${JSON.stringify(data)}`);
  }

  return data;
}