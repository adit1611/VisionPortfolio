import { NextResponse } from 'next/server'
import { MailtrapClient } from 'mailtrap'
import { buildContactEmail } from '@/lib/emailTemplate'

const isSandbox = process.env.MAILTRAP_USE_SANDBOX === 'true'

const client = new MailtrapClient({
  token: process.env.MAILENV!,
  ...(isSandbox && {
    sandbox: true,
    inboxId: Number(process.env.MAILTRAP_INBOX_ID),
  }),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const name = String(body.name ?? '').trim()
    const email = String(body.email ?? '').trim()
    const socialmedia = String(body.socialmedia ?? '').trim()
    const message = String(body.message ?? '').trim()

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required.' },
        { status: 400 }
      )
    }

    const { html, text } = buildContactEmail({
      name,
      email,
      socialmedia,
      message,
      domain: 'firestar16aditya99.dpdns.org',
    })

    const response = await client.send({
      from: {
        email: process.env.MAILTRAP_SENDER_EMAIL!,
        name: 'Portfolio Contact',
      },
      to: [{ email: process.env.CONTACT_RECEIVER_EMAIL! }],
      reply_to: {
        email,
        name,
      },
      subject: `[Portfolio Query] ${name}`,
      html,
      text,
      category: 'Portfolio Contact',
    })

    return NextResponse.json({
      success: true,
      messageIds: response.message_ids,
    })
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Failed to send email.'
    return NextResponse.json({ error: errorMessage }, { status: 500 })
  }
}