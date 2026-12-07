import nodemailer from 'nodemailer';
import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  applyCorsAndSecurityHeaders,
  checkRateLimit,
  escapeHtml,
  isValidEmail,
  isValidPhone,
  isHoneypotTriggered,
  handleApiError,
} from './_utils';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // --- 1. CORS, Security Headers & Method Check ---
  if (applyCorsAndSecurityHeaders(req, res)) return;

  // --- 2. Rate Limiting (5 requests per minute per IP) ---
  if (checkRateLimit(req, res, 5, 60000)) return;

  // --- 3. Honeypot Bot Trap ---
  if (isHoneypotTriggered(req.body)) {
    // Return simulated success to avoid alerting the bot
    return res.status(200).json({ success: true, id: `ARC-${Math.floor(1000 + Math.random() * 9000)}` });
  }

  // --- 4. Input Extraction & Validation ---
  const body = req.body || {};
  const firstName = typeof body.firstName === 'string' ? body.firstName.trim() : '';
  const lastName = typeof body.lastName === 'string' ? body.lastName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const visaCategory = typeof body.visaCategory === 'string' ? body.visaCategory.trim() : '';
  const country = typeof body.country === 'string' ? body.country.trim() : '';
  const details = typeof body.details === 'string' ? body.details.trim() : '';

  const missing: string[] = [];
  if (!firstName) missing.push('firstName');
  if (!lastName) missing.push('lastName');
  if (!email) missing.push('email');
  if (!phone) missing.push('phone');
  if (!visaCategory) missing.push('visaCategory');
  if (!country) missing.push('country');

  if (missing.length > 0) {
    return res.status(400).json({
      success: false,
      error: `Missing required fields: ${missing.join(', ')}`,
    });
  }

  // Length constraints
  if (firstName.length > 80 || lastName.length > 80) {
    return res.status(400).json({ success: false, error: 'Name field exceeds maximum allowed length.' });
  }
  if (visaCategory.length > 100 || country.length > 100) {
    return res.status(400).json({ success: false, error: 'Category or country exceeds maximum allowed length.' });
  }
  if (details.length > 3000) {
    return res.status(400).json({ success: false, error: 'Details message exceeds maximum allowed length (3,000 characters).' });
  }

  // Format validation
  if (!isValidEmail(email)) {
    return res.status(400).json({ success: false, error: 'Invalid email address format.' });
  }
  if (!isValidPhone(phone)) {
    return res.status(400).json({ success: false, error: 'Invalid phone number format.' });
  }

  // --- 5. Environment Variable Guard ---
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (!smtpUser || !smtpPass) {
    console.error('[CONFIG ERROR] Missing SMTP_USER or SMTP_PASS environment variables.');
    return res.status(500).json({
      success: false,
      error: 'Email service is temporarily unavailable. Please contact us directly by phone or WhatsApp.',
    });
  }

  // --- 6. Sanitized Values for HTML Emails ---
  const safeFirstName = escapeHtml(firstName);
  const safeLastName = escapeHtml(lastName);
  const safeFullName = `${safeFirstName} ${safeLastName}`;
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone);
  const safeVisaCategory = escapeHtml(visaCategory);
  const safeCountry = escapeHtml(country);
  const safeDetails = escapeHtml(details);

  const serviceId = `ARC-${Math.floor(1000 + Math.random() * 9000)}`;
  const navy = '#0a192f';
  const gold = '#c5a059';

  // --- 7. Nodemailer Transporter ---
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
    // Connection timeout to prevent hanging connections
    connectionTimeout: 10000,
    greetingTimeout: 5000,
    socketTimeout: 15000,
  });

  try {
    // --- 8. Admin Notification Email ---
    const adminMail = {
      from: `"Apex Route Consultants" <${smtpUser}>`,
      to: smtpUser,
      subject: `🚨 NEW CONSULTATION REQUEST: #${serviceId} - ${safeFullName}`,
      html: `
        <div style="background-color: #f1f5f9; padding: 40px 20px; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
          <table align="center" width="100%" style="max-width: 600px; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.1);">
            <tr><td style="background: ${navy}; padding: 30px; text-align: center;"><h1 style="color: #ffffff; margin: 0; font-size: 22px;">NEW CONSULTATION REQUEST</h1></td></tr>
            <tr>
              <td style="padding: 40px;">
                <p style="color: ${gold}; font-weight: bold; text-transform: uppercase; border-left: 4px solid ${gold}; padding-left: 10px;">Case Information</p>
                <table width="100%" style="font-size: 15px; line-height: 2;">
                  <tr><td width="120" style="color: #94a3b8;">ID:</td><td><strong>#${serviceId}</strong></td></tr>
                  <tr><td style="color: #94a3b8;">Client:</td><td><strong>${safeFullName}</strong></td></tr>
                  <tr><td style="color: #94a3b8;">Service:</td><td>${safeVisaCategory}</td></tr>
                  <tr><td style="color: #94a3b8;">Country:</td><td>${safeCountry}</td></tr>
                  <tr><td style="color: #94a3b8;">Phone:</td><td><a href="tel:${safePhone}" style="color: ${navy}; text-decoration: none; font-weight: bold;">${safePhone}</a></td></tr>
                  <tr><td style="color: #94a3b8;">Email:</td><td>${safeEmail}</td></tr>
                </table>
                <div style="margin-top: 30px; padding: 20px; background: #f8fafc; border-radius: 8px; font-style: italic; color: #475569;">"${safeDetails || 'No additional instructions.'}"</div>
              </td>
            </tr>
            <tr><td style="background: #1e293b; padding: 20px; text-align: center; color: #ffffff; font-size: 11px;">Apex Route Consultants • Premium Immigration Services</td></tr>
          </table>
        </div>`,
    };

    // --- 9. Client Confirmation Email ---
    const customerMail = {
      from: `"Apex Route Consultants" <${smtpUser}>`,
      to: email, // Raw validated email for Nodemailer envelope
      subject: `Request Confirmed: ${safeVisaCategory} - Apex Route`,
      html: `
        <div style="background-color: #f8fafc; padding: 40px 20px; font-family: 'Segoe UI', sans-serif;">
          <table align="center" width="100%" style="max-width: 600px; background: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
            <tr><td style="padding: 40px; text-align: center;"><h2 style="color: ${navy}; font-size: 28px; margin: 0;">Request Received</h2><p style="color: ${gold}; text-transform: uppercase; letter-spacing: 2px;">Apex Route Consultants</p></td></tr>
            <tr>
              <td style="padding: 0 40px 40px;">
                <p>Hello <strong>${safeFullName}</strong>,</p>
                <p>We have successfully received your inquiry regarding <strong>${safeVisaCategory}</strong> for <strong>${safeCountry}</strong>.</p>
                <div style="background: ${navy}; color: white; padding: 25px; border-radius: 12px; margin: 25px 0; text-align: center;">
                  <span style="font-size: 12px; opacity: 0.7;">REFERENCE ID</span><br><span style="font-size: 20px; font-weight: bold; color: ${gold};">#${serviceId}</span>
                  <p style="font-size: 14px; margin-top: 15px;">A senior immigration expert will contact you at <strong>${safePhone}</strong> within 24 business hours.</p>
                </div>
                <p style="font-size: 14px; color: #64748b; line-height: 1.6;">Our team is reviewing your profile to provide the most accurate assessment for your visa application.</p>
              </td>
            </tr>
            <tr><td style="background: #1e293b; padding: 10px; text-align: center; color: #ffffff; font-size: 11px;">If you have urgent queries, please feel free to reply to this email.</td></tr>
            <tr><td style="padding: 25px; background: #f1f5f9; text-align: center; font-size: 12px; color: #64748b;"><strong>Apex Route Consultants</strong><br>LG12A, Big City Plaza, Gulberg 3, Lahore<br>© 2026 Licensed &amp; Insured</td></tr>
          </table>
        </div>`,
    };

    await Promise.all([transporter.sendMail(adminMail), transporter.sendMail(customerMail)]);
    return res.status(200).json({ success: true, id: serviceId });
  } catch (error: any) {
    return handleApiError(
      res,
      'send-email',
      error,
      'Unable to send your request at this time. Please try again later or reach us via WhatsApp.'
    );
  }
}
