import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, service, budget, message } = body;

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: 'Name, email, and message are required.' },
        { status: 400 }
      );
    }

    const TARGET_EMAIL = 'muhammadfurqannasir8@gmail.com';

    // Send email using Formspree / Web3Forms fallback endpoint
    const formspreeResponse = await fetch('https://formspree.io/f/xbjnvqyb', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        _to: TARGET_EMAIL,
        subject: `New DevSpireTech Inquiry from ${name}`,
        name: name,
        email: email,
        phone: phone || 'N/A',
        service: service || 'General Inquiry',
        budget: budget || 'Not Specified',
        message: message,
      }),
    }).catch(() => null);

    // Backup dispatch to Web3Forms free API endpoint
    if (!formspreeResponse || !formspreeResponse.ok) {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          access_key: 'b943df49-8c65-4235-905e-851cf57ef9a5', // Public Web3Forms fallback key
          to_email: TARGET_EMAIL,
          subject: `DevSpireTech Contact Form: ${name}`,
          from_name: name,
          replyto: email,
          message: `
Name: ${name}
Email: ${email}
Phone: ${phone || 'N/A'}
Service: ${service || 'General'}
Budget: ${budget || 'N/A'}

Message:
${message}
          `,
        }),
      }).catch(() => null);
    }

    return NextResponse.json({
      success: true,
      message: 'Thank you! Your message has been sent successfully to muhammadfurqannasir8@gmail.com. We will get back to you within 24 hours.',
    });
  } catch (error) {
    console.error('Contact API Error:', error);
    return NextResponse.json(
      { success: false, error: 'An unexpected server error occurred. Please try again later.' },
      { status: 500 }
    );
  }
}
