import { NextResponse } from "next/server"
import * as nodemailer from "nodemailer"

export async function POST(req: Request) {
  try {
    const data = await req.json().catch(() => null)
    if (!data || !data.id || !data.deviceType || !data.userEmail) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 })
    }

    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, EMAIL_FROM, EMAIL_TO } = process.env as Record<
      string,
      string | undefined
    >

    if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !EMAIL_FROM) {
      return NextResponse.json(
        {
          error:
            "Missing SMTP environment variables. Please set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, EMAIL_FROM.",
        },
        { status: 500 },
      )
    }

    const to = EMAIL_TO || EMAIL_FROM

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: Number(SMTP_PORT) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })

    const subject = `New E-Waste Pickup Scheduled • ${data.deviceType} (${data.quantityRange})`
    const text = `
Pickup ID: ${data.id}
Customer: ${data.name} (${data.userEmail})
Phone: ${data.phone}

Address:
${data.address?.street}
${data.address?.city}, ${data.address?.state} ${data.address?.zip}

Device: ${data.deviceType}
Quantity: ${data.quantityRange}
Preferred Date: ${data.preferredDate || "N/A"}
Notes: ${data.description || "—"}

Submitted At: ${new Date(data.createdAt).toLocaleString()}
    `.trim()

    const html = `
      <div style="font-family:system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;line-height:1.5;color:#0b3d2e">
        <h2>New E-Waste Pickup Scheduled</h2>
        <p><strong>Pickup ID:</strong> ${data.id}</p>
        <p><strong>Customer:</strong> ${data.name} (${data.userEmail})</p>
        <p><strong>Phone:</strong> ${data.phone}</p>
        <p><strong>Address:</strong><br/>
          ${data.address?.street}<br/>
          ${data.address?.city}, ${data.address?.state} ${data.address?.zip}
        </p>
        <p><strong>Device:</strong> ${data.deviceType}</p>
        <p><strong>Quantity:</strong> ${data.quantityRange}</p>
        <p><strong>Preferred Date:</strong> ${data.preferredDate || "N/A"}</p>
        <p><strong>Notes:</strong> ${data.description || "—"}</p>
        <p>Submitted At: ${new Date(data.createdAt).toLocaleString()}</p>
      </div>
    `

    await transporter.sendMail({
      from: EMAIL_FROM,
      to,
      subject,
      text,
      html,
      replyTo: data.userEmail,
    })

    return NextResponse.json({ message: "Email sent", status: "confirmed" })
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Failed to send email" }, { status: 500 })
  }
}
