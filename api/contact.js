export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' })
    return
  }

  const { name, email, company, role, project, budget, timeline } = req.body || {}

  if (!name || !email || !company || !project || !budget || !timeline) {
    res.status(400).json({ error: 'Missing required fields' })
    return
  }

  const resendKey = process.env.RESEND_API_KEY
  const fromEmail = process.env.RESEND_FROM

  if (!resendKey || !fromEmail) {
    res.status(500).json({ error: 'Email service not configured' })
    return
  }

  const payload = {
    from: fromEmail,
    to: ['admin@strobil.ai'],
    subject: `New Strobil.io lead: ${company}`,
    html: `
      <h2>New project inquiry</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Company:</strong> ${company}</p>
      <p><strong>Role:</strong> ${role || 'Not provided'}</p>
      <p><strong>Budget:</strong> ${budget}</p>
      <p><strong>Timeline:</strong> ${timeline}</p>
      <p><strong>Project overview:</strong><br/>${project}</p>
    `,
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      const errorBody = await response.text()
      res.status(502).json({ error: 'Resend API error', details: errorBody })
      return
    }

    res.status(200).json({ ok: true })
  } catch (error) {
    res.status(500).json({ error: 'Email send failed' })
  }
}
