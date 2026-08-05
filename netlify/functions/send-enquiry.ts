import type { Handler } from '@netlify/functions'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export const handler: Handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' }
  }

  let body: Record<string, string>
  try {
    body = JSON.parse(event.body ?? '{}')
  } catch {
    return { statusCode: 400, body: 'Invalid JSON' }
  }

  const { name, phone, email, product, message } = body

  if (!name || !phone || !message) {
    return { statusCode: 400, body: 'Missing required fields' }
  }

  try {
    await resend.emails.send({
      from: 'TMS Steel Enquiries <enquiries@tms-steel.co.za>',
      to: 'info@tms-steel.co.za',
      replyTo: email || undefined,
      subject: `New Enquiry${product ? ` — ${product}` : ''} from ${name}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#0d0d0d;color:#f0f0f0;border-radius:8px;overflow:hidden">
          <div style="background:#d93b3b;padding:20px 30px">
            <h1 style="margin:0;font-size:20px;color:#fff;letter-spacing:0.1em">NEW PRODUCT ENQUIRY</h1>
            <p style="margin:4px 0 0;color:rgba(255,255,255,0.8);font-size:14px">TMS Steel Website</p>
          </div>
          <div style="padding:30px">
            <table style="width:100%;border-collapse:collapse">
              <tr>
                <td style="padding:10px 0;color:#888;font-size:13px;width:140px;vertical-align:top">NAME</td>
                <td style="padding:10px 0;color:#f0f0f0;font-weight:600">${escHtml(name)}</td>
              </tr>
              <tr>
                <td style="padding:10px 0;color:#888;font-size:13px;vertical-align:top">PHONE</td>
                <td style="padding:10px 0;color:#f0f0f0"><a href="tel:${escHtml(phone)}" style="color:#d93b3b;text-decoration:none">${escHtml(phone)}</a></td>
              </tr>
              ${email ? `
              <tr>
                <td style="padding:10px 0;color:#888;font-size:13px;vertical-align:top">EMAIL</td>
                <td style="padding:10px 0;color:#f0f0f0"><a href="mailto:${escHtml(email)}" style="color:#d93b3b;text-decoration:none">${escHtml(email)}</a></td>
              </tr>` : ''}
              ${product ? `
              <tr>
                <td style="padding:10px 0;color:#888;font-size:13px;vertical-align:top">PRODUCT</td>
                <td style="padding:10px 0;color:#f0f0f0">${escHtml(product)}</td>
              </tr>` : ''}
              <tr>
                <td style="padding:10px 0;color:#888;font-size:13px;vertical-align:top">MESSAGE</td>
                <td style="padding:10px 0;color:#f0f0f0;white-space:pre-wrap">${escHtml(message)}</td>
              </tr>
            </table>
          </div>
          <div style="padding:20px 30px;border-top:1px solid #222;font-size:12px;color:#555">
            Sent via tms-steel.co.za contact form
          </div>
        </div>
      `,
    })

    return {
      statusCode: 200,
      body: JSON.stringify({ ok: true }),
    }
  } catch (err) {
    console.error('Resend error:', err)
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Failed to send email' }),
    }
  }
}

function escHtml(str: string) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}
