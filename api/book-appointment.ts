import nodemailer from 'nodemailer';
import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (!smtpUser || !smtpPass) {
    console.error('Missing SMTP_USER or SMTP_PASS environment variables.');
    return res.status(500).json({
      success: false,
      error: 'Server email configuration is missing. Please contact support.',
    });
  }

  const { name, email, phone, service, country, message } = req.body || {};

  const missing: string[] = [];
  if (!name) missing.push('name');
  if (!email) missing.push('email');
  if (!phone) missing.push('phone');

  if (missing.length > 0) {
    return res.status(400).json({ success: false, error: `Missing required fields: ${missing.join(', ')}` });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, error: 'Invalid email address format.' });
  }

  const appointmentId = `APT-${Math.floor(1000 + Math.random() * 9000)}`;
  const navy = '#0a192f';
  const gold = '#c5a059';

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user: smtpUser, pass: smtpPass },
  });

  try {
    // ---- ADMIN NOTIFICATION EMAIL ----
    const adminMail = {
      from: `"Apex Route — AI Assistant" <${smtpUser}>`,
      to: smtpUser,
      subject: `📅 NEW APPOINTMENT REQUEST #${appointmentId} — ${name}`,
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
                <tr><td style="color:#94a3b8;">Full Name:</td><td><strong>${name}</strong></td></tr>
                <tr><td style="color:#94a3b8;">Email:</td><td><a href="mailto:${email}" style="color:${navy};font-weight:bold;">${email}</a></td></tr>
                <tr><td style="color:#94a3b8;">Phone:</td><td><a href="tel:${phone}" style="color:${navy};font-weight:bold;">${phone}</a></td></tr>
                <tr><td style="color:#94a3b8;">Service:</td><td>${service || 'Not specified'}</td></tr>
                <tr><td style="color:#94a3b8;">Country:</td><td>${country || 'Not specified'}</td></tr>
              </table>
              ${message ? `<div style="margin-top:24px;padding:18px 20px;background:#f8fafc;border-radius:10px;border-left:3px solid ${gold};">
                <p style="color:#64748b;margin:0 0 6px;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Client Message</p>
                <p style="color:#334155;margin:0;font-style:italic;">"${message}"</p>
              </div>` : ''}
              <div style="margin-top:28px;padding:16px 20px;background:#fef3c7;border-radius:10px;text-align:center;">
                <p style="color:#92400e;margin:0;font-size:14px;font-weight:600;">⏰ Please respond within 24 business hours.</p>
              </div>
            </td></tr>
            <tr><td style="background:#1e293b;padding:18px;text-align:center;color:#94a3b8;font-size:11px;">Apex Route Consultants • Premium Immigration Services • Lahore, Pakistan</td></tr>
          </table>
        </div>`,
    };

    // ---- CLIENT CONFIRMATION EMAIL ----
    const firstName = name.split(' ')[0];
    const clientMail = {
      from: `"Apex Route Consultants" <${smtpUser}>`,
      to: email,
      subject: `Appointment Confirmed — Apex Route Consultants #${appointmentId}`,
      html: `
        <div style="background-color:#f8fafc;padding:40px 20px;font-family:'Segoe UI',sans-serif;">
          <table align="center" width="100%" style="max-width:600px;background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.08);">
            <tr><td style="background:${navy};padding:36px 40px;text-align:center;">
              <h2 style="color:#fff;font-size:26px;margin:0;">Appointment Booked ✓</h2>
              <p style="color:${gold};text-transform:uppercase;letter-spacing:2px;font-size:12px;margin:8px 0 0;">Apex Route Consultants</p>
            </td></tr>
            <tr><td style="padding:36px 40px;">
              <p style="font-size:16px;color:#334155;">Dear <strong>${firstName}</strong>,</p>
              <p style="color:#475569;line-height:1.7;">Thank you for reaching out through our AI Assistant. We have received your appointment request and a senior immigration consultant will be in touch with you shortly.</p>

              <div style="background:${navy};color:#fff;padding:24px;border-radius:14px;margin:28px 0;text-align:center;">
                <p style="font-size:11px;opacity:0.6;text-transform:uppercase;letter-spacing:2px;margin:0 0 6px;">Your Reference ID</p>
                <p style="font-size:22px;font-weight:bold;color:${gold};margin:0 0 16px;">#${appointmentId}</p>
                <p style="font-size:14px;margin:0;opacity:0.9;">Our team will contact you at <strong>${phone}</strong> within <strong>24 business hours</strong>.</p>
              </div>

              <table width="100%" style="font-size:14px;line-height:2;color:#475569;">
                ${service ? `<tr><td style="color:#94a3b8;width:130px;">Service:</td><td>${service}</td></tr>` : ''}
                ${country ? `<tr><td style="color:#94a3b8;">Country:</td><td>${country}</td></tr>` : ''}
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
    console.error('Appointment email sending failed:', error);
    return res.status(500).json({ success: false, error: error.message || 'Failed to send confirmation email.' });
  }
}
