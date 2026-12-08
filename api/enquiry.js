export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed.' })
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {}
    const name = typeof body.name === 'string' ? body.name.trim() : ''
    const email = typeof body.email === 'string' ? body.email.trim() : ''
    const company = typeof body.company === 'string' ? body.company.trim() : ''
    const message = typeof body.message === 'string' ? body.message.trim() : ''

    if (name.length < 2 || name.length > 100) {
      return res.status(400).json({ error: 'Please enter a name between 2 and 100 characters.' })
    }
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' })
    }
    if (company.length > 150) {
      return res.status(400).json({ error: 'Company name must be 150 characters or fewer.' })
    }
    if (message.length < 10 || message.length > 5000) {
      return res.status(400).json({ error: 'Please enter an enquiry between 10 and 5,000 characters.' })
    }

    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      console.error('RESEND_API_KEY is not configured.')
      return res.status(500).json({ error: 'The enquiry service is not configured yet. Please try again later.' })
    }

    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'GOGEM AI Website <enquiries@gogemai.com>',
        to: ['customer.support@gogemai.com'],
        reply_to: email,
        subject: `New website enquiry from ${name}`,
        text: [
          'A new enquiry was submitted through gogemai.com.',
          '',
          `Name: ${name}`,
          `Email: ${email}`,
          `Company: ${company || 'Not provided'}`,
          '',
          'Enquiry:',
          message,
        ].join('\n'),
      }),
    })

    if (!emailResponse.ok) {
      const errorDetails = await emailResponse.text()
      console.error('Resend email request failed:', emailResponse.status, errorDetails)
      return res.status(502).json({ error: 'We could not deliver your enquiry email. Please try again later.' })
    }

    return res.status(200).json({ success: true })
  } catch (error) {
    console.error('Enquiry API error:', error)
    return res.status(500).json({ error: 'Something went wrong while sending your enquiry.' })
  }
}
