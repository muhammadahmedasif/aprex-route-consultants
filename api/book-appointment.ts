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
    return res.status(200).json({ success: true, id: `APT-${Math.floor(1000 + Math.random() * 9000)}` });
  }

  // --- 4. Input Extraction & Validation ---
  const body = req.body || {};
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const service = typeof body.service === 'string' ? body.service.trim() : '';
  const country = typeof body.country === 'string' ? body.country.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  const missing: string[] = [];
  if (!name) missing.push('name');
  if (!email) missing.push('email');
  if (!phone) missing.push('phone');

  if (missing.length > 0) {
    return res.status(400).json({ success: false, error: `Missing required fields: ${missing.join(', ')}` });
  }

  // Length constraints
  if (name.length > 100) {
    return res.status(400).json({ success: false, error: 'Name exceeds maximum allowed length.' });
  }
  if (service.length > 100 || country.length > 100) {
    return res.status(400).json({ success: false, error: 'Service or country exceeds maximum allowed length.' });
  }
  if (message.length > 3000) {
    return res.status(400).json({ success: false, error: 'Message exceeds maximum allowed length (3,000 characters).' });
  }

  // Format checks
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
      error: 'Appointment booking is temporarily unavailable. Please contact us directly by phone or WhatsApp.',
    });
  }

  // --- 6. Sanitized Values for HTML Emails ---
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone);
  const safeService = escapeHtml(service);
  const safeCountry = escapeHtml(country);
  const safeMessage = escapeHtml(message);

  const appointmentId = `APT-${Math.floor(1000 + Math.random() * 9000)}`;
  const navy = '#0a192f';
  const gold = '#c5a059';

  // --- 7. Nodemailer Transporter ---
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user: smtpUser, pass: smtpPass },
    connectionTimeout: 10000,
    greetingTimeout: 5000,
    socketTimeout: 15000,
  });

  try {
    // ---- 8. ADMIN NOTIFICATION EMAIL ----
    const adminMail = {
      from: `"Apex Route — AI Assistant" <${smtpUser}>`,
      to: smtpUser,
      subject: `📅 NEW APPOINTMENT REQUEST #${appointmentId} — ${safeName}`,
      html: `
        <div style="background-color:#f1f5f9;padding:40px 20px;font-family:'Segoe UI',sans-serif;">
          <table align="center" width="100%" style="max-width:600px;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 10px 25px rgba(0,0,0,0.1);">
            <tr><td style="background:${navy};padding:28px 30px;text-align:center;">
              <h1 style="color:#fff;margin:0;font-size:20px;letter-spacing:1px;">📅 NEW APPOINTMENT REQUEST</h1>
              <p style="color:${gold};margin:6px 0 0;font-size:13px;letter-spacing:2px;text-transform:uppercase;">Via AI Assistant — Aria</p>
            </td></tr>
            <tr><td style="padding:36px 40px;">
              <p style="color:${gold};font-weight:bold;text-transform:uppercase;border-left:4px solid ${gold};padding-left:10px;margin-top:0;">Client Details</p>
              <table width="100%" style="font-size:15px;line-height:2.2;border-collapse:collapse;">
                <tr><td style="color:#94a3b8;width:130px;">Ref. ID:</td><td><strong style="color:${navy};">#${appointmentId}</strong></td></tr>
                <tr><td style="color:#94a3b8;">Full Name:</td><td><strong>${safeName}</strong></td></tr>
                <tr><td style="color:#94a3b8;">Email:</td><td><a href="mailto:${safeEmail}" style="color:${navy};font-weight:bold;">${safeEmail}</a></td></tr>
                <tr><td style="color:#94a3b8;">Phone:</td><td><a href="tel:${safePhone}" style="color:${navy};font-weight:bold;">${safePhone}</a></td></tr>
                <tr><td style="color:#94a3b8;">Service:</td><td>${safeService || 'Not specified'}</td></tr>
                <tr><td style="color:#94a3b8;">Country:</td><td>${safeCountry || 'Not specified'}</td></tr>
              </table>
              ${safeMessage ? `<div style="margin-top:24px;padding:18px 20px;background:#f8fafc;border-radius:10px;border-left:3px solid ${gold};">
                <p style="color:#64748b;margin:0 0 6px;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Client Message</p>
                <p style="color:#334155;margin:0;font-style:italic;">"${safeMessage}"</p>
              </div>` : ''}
              <div style="margin-top:28px;padding:16px 20px;background:#fef3c7;border-radius:10px;text-align:center;">
                <p style="color:#92400e;margin:0;font-size:14px;font-weight:600;">⏰ Please respond within 24 business hours.</p>
              </div>
            </td></tr>
            <tr><td style="background:#1e293b;padding:18px;text-align:center;color:#94a3b8;font-size:11px;">Apex Route Consultants • Premium Immigration Services • Lahore, Pakistan</td></tr>
          </table>
        </div>`,
    };

    // ---- 9. CLIENT CONFIRMATION EMAIL ----
    const safeFirstName = safeName.split(' ')[0] || safeName;
    const clientMail = {
      from: `"Apex Route Consultants" <${smtpUser}>`,
      to: email, // Validated destination address
      subject: `Appointment Confirmed — Apex Route Consultants #${appointmentId}`,
      html: `
        <div style="background-color:#f8fafc;padding:40px 20px;font-family:'Segoe UI',sans-serif;">
          <table align="center" width="100%" style="max-width:600px;background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.08);">
            <tr><td style="background:${navy};padding:36px 40px;text-align:center;">
              <h2 style="color:#fff;font-size:26px;margin:0;">Appointment Booked ✓</h2>
              <p style="color:${gold};text-transform:uppercase;letter-spacing:2px;font-size:12px;margin:8px 0 0;">Apex Route Consultants</p>
            </td></tr>
            <tr><td style="padding:36px 40px;">
              <p style="font-size:16px;color:#334155;">Dear <strong>${safeFirstName}</strong>,</p>
              <p style="color:#475569;line-height:1.7;">Thank you for reaching out through our AI Assistant. We have received your appointment request and a senior immigration consultant will be in touch with you shortly.</p>

              <div style="background:${navy};color:#fff;padding:24px;border-radius:14px;margin:28px 0;text-align:center;">
                <p style="font-size:11px;opacity:0.6;text-transform:uppercase;letter-spacing:2px;margin:0 0 6px;">Your Reference ID</p>
                <p style="font-size:22px;font-weight:bold;color:${gold};margin:0 0 16px;">#${appointmentId}</p>
                <p style="font-size:14px;margin:0;opacity:0.9;">Our team will contact you at <strong>${safePhone}</strong> within <strong>24 business hours</strong>.</p>
              </div>

              <table width="100%" style="font-size:14px;line-height:2;color:#475569;">
                ${safeService ? `<tr><td style="color:#94a3b8;width:130px;">Service:</td><td>${safeService}</td></tr>` : ''}
                ${safeCountry ? `<tr><td style="color:#94a3b8;width:130px;">Country:</td><td>${safeCountry}</td></tr>` : ''}
              </table>

              <div style="margin-top:28px;padding:18px 20px;background:#f1f5f9;border-radius:12px;">
                <p style="color:#475569;margin:0;font-size:14px;">Need to reach us sooner? Contact us directly:</p>
                <p style="margin:8px 0 0;"><a href="tel:+923398410100" style="color:${navy};font-weight:bold;text-decoration:none;">📞 +92 339 8410100</a></p>
                <p style="margin:4px 0 0;"><a href="mailto:info@apexrouteconsultants.com" style="color:${navy};font-weight:bold;text-decoration:none;">✉️ info@apexrouteconsultants.com</a></p>
              </div>
            </td></tr>
            <tr><td style="padding:18px 40px;background:#f1f5f9;text-align:center;font-size:12px;color:#64748b;">
              <strong>Apex Route Consultants</strong><br/>
              LG12A, Big City Plaza, Gulberg 3, Lahore<br/>
              © 2026 Licensed &amp; Insured
            </td></tr>
          </table>
        </div>`,
    };

    await Promise.all([transporter.sendMail(adminMail), transporter.sendMail(clientMail)]);
    return res.status(200).json({ success: true, id: appointmentId });
  } catch (error: any) {
    return handleApiError(
      res,
      'book-appointment',
      error,
      'Unable to book your appointment at this time. Please try again later or reach us via WhatsApp.'
    );
  }
}
