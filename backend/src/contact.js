const https = require('https');
const { SESClient, SendEmailCommand } = require('@aws-sdk/client-ses');

const RECAPTCHA_SECRET_KEY = process.env.RECAPTCHA_SECRET_KEY;
const ALLOWED_ORIGINS = process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:5173', 'http://localhost:5174'];
const SES_EMAIL = process.env.SES_EMAIL || 'info@gdidigitalsolutions.com';
const AWS_REGION = process.env.AWS_REGION || 'us-west-2';

const sesClient = new SESClient({ region: AWS_REGION });

/**
 * Verify reCAPTCHA token with Google
 */
async function verifyRecaptcha(token) {
  return new Promise((resolve, reject) => {
    const postData = `secret=${RECAPTCHA_SECRET_KEY}&response=${token}`;

    const options = {
      hostname: 'www.google.com',
      port: 443,
      path: '/recaptcha/api/siteverify',
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(postData),
      },
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(new Error('Failed to parse reCAPTCHA response'));
        }
      });
    });

    req.on('error', reject);
    req.write(postData);
    req.end();
  });
}

/**
 * Send email via AWS SES
 */
async function sendEmail({ name, email, company, phone, message }) {
  const subject = `New Contact Form Submission from ${name}`;

  const bodyText = `
New contact form submission:

Name: ${name}
Email: ${email}
Company: ${company || 'Not provided'}
Phone: ${phone || 'Not provided'}

Message:
${message}

---
This email was sent from the GDI Digital Solutions website contact form.
  `.trim();

  const bodyHtml = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: #2563eb; color: white; padding: 20px; border-radius: 8px 8px 0 0; }
    .content { background: #f9fafb; padding: 20px; border: 1px solid #e5e7eb; }
    .field { margin-bottom: 15px; }
    .label { font-weight: bold; color: #374151; }
    .value { margin-top: 5px; }
    .message-box { background: white; padding: 15px; border-radius: 8px; border: 1px solid #e5e7eb; }
    .footer { font-size: 12px; color: #6b7280; margin-top: 20px; padding-top: 20px; border-top: 1px solid #e5e7eb; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h2 style="margin: 0;">New Contact Form Submission</h2>
    </div>
    <div class="content">
      <div class="field">
        <div class="label">Name:</div>
        <div class="value">${name}</div>
      </div>
      <div class="field">
        <div class="label">Email:</div>
        <div class="value"><a href="mailto:${email}">${email}</a></div>
      </div>
      <div class="field">
        <div class="label">Company:</div>
        <div class="value">${company || 'Not provided'}</div>
      </div>
      <div class="field">
        <div class="label">Phone:</div>
        <div class="value">${phone || 'Not provided'}</div>
      </div>
      <div class="field">
        <div class="label">Message:</div>
        <div class="message-box">${message.replace(/\n/g, '<br>')}</div>
      </div>
      <div class="footer">
        This email was sent from the GDI Digital Solutions website contact form.
      </div>
    </div>
  </div>
</body>
</html>
  `.trim();

  const command = new SendEmailCommand({
    Source: SES_EMAIL,
    Destination: {
      ToAddresses: [SES_EMAIL],
    },
    ReplyToAddresses: [email],
    Message: {
      Subject: {
        Data: subject,
        Charset: 'UTF-8',
      },
      Body: {
        Text: {
          Data: bodyText,
          Charset: 'UTF-8',
        },
        Html: {
          Data: bodyHtml,
          Charset: 'UTF-8',
        },
      },
    },
  });

  return sesClient.send(command);
}

/**
 * Build CORS headers
 */
function getCorsHeaders(origin) {
  const allowedOrigin = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };
}

/**
 * Lambda handler for contact form submissions
 */
exports.handler = async (event) => {
  const origin = event.headers?.origin || event.headers?.Origin || '';
  const corsHeaders = getCorsHeaders(origin);

  // Handle CORS preflight
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers: corsHeaders, body: '' };
  }

  try {
    const body = JSON.parse(event.body || '{}');
    const { name, email, company, phone, message, recaptchaToken } = body;

    // Validate required fields
    if (!name || !email || !message) {
      return {
        statusCode: 400,
        headers: corsHeaders,
        body: JSON.stringify({ error: 'Missing required fields: name, email, message' }),
      };
    }

    if (!recaptchaToken) {
      return {
        statusCode: 400,
        headers: corsHeaders,
        body: JSON.stringify({ error: 'Missing reCAPTCHA token' }),
      };
    }

    // Verify reCAPTCHA
    const recaptchaResult = await verifyRecaptcha(recaptchaToken);

    if (!recaptchaResult.success) {
      console.error('reCAPTCHA verification failed:', recaptchaResult['error-codes']);
      return {
        statusCode: 400,
        headers: corsHeaders,
        body: JSON.stringify({ error: 'reCAPTCHA verification failed' }),
      };
    }

    // Send email
    console.log('Sending email for contact form submission:', { name, email, company, phone });
    await sendEmail({ name, email, company, phone, message });
    console.log('Email sent successfully');

    return {
      statusCode: 200,
      headers: corsHeaders,
      body: JSON.stringify({
        success: true,
        message: 'Thank you for your message! We will get back to you soon.'
      }),
    };

  } catch (error) {
    console.error('Error processing contact form:', error);
    return {
      statusCode: 500,
      headers: corsHeaders,
      body: JSON.stringify({ error: 'Internal server error' }),
    };
  }
};
