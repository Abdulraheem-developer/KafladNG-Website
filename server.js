require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const path = require('path');

const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '20kb' }));
const dist = path.join(__dirname, 'dist');
app.use(express.static(dist));

const port = Number(process.env.SMTP_PORT || 465);
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port,
  secure: port === 465,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

const esc = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const clip = (s, n) => String(s || '').slice(0, n);
const hits = new Map(); // simple rate limit: 5 inquiries per IP per hour

app.post('/api/inquiry', async (req, res) => {
  const now = Date.now();
  const recent = (hits.get(req.ip) || []).filter((t) => now - t < 3600000);
  if (recent.length >= 5) return res.status(429).json({ error: 'Too many requests' });
  hits.set(req.ip, [...recent, now]);

  const b = req.body || {};
  if (b.website) return res.json({ ok: true }); // honeypot: bots fill this field

  const name = clip(b.name, 120), company = clip(b.company, 160), email = clip(b.email, 160);
  const phone = clip(b.phone, 40), service = clip(b.service, 120), message = clip(b.message, 4000);
  if (!name || !company || !message || !/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ error: 'Invalid input' });
  }

  try {
    await transporter.sendMail({
      from: `"Kaflad Website" <${process.env.SMTP_USER}>`,
      to: process.env.INQUIRY_TO,
      replyTo: email,
      subject: `New inquiry: ${service || 'General'} - ${name}`,
      text: `Name: ${name}\nCompany: ${company}\nEmail: ${email}\nPhone: ${phone}\nService: ${service}\n\n${message}`,
      html: `<h3>New website inquiry</h3><p><b>Name:</b> ${esc(name)}<br><b>Company:</b> ${esc(company)}<br><b>Email:</b> ${esc(email)}<br><b>Phone:</b> ${esc(phone)}<br><b>Service:</b> ${esc(service)}</p><p>${esc(message).replace(/\n/g, '<br>')}</p>`,
    });
    res.json({ ok: true });
  } catch (err) {
    console.error('Email failed:', err.message);
    res.status(500).json({ error: 'Send failed' });
  }
});

// Single-page app: any other URL serves index.html (React Router handles it)
app.get('*', (req, res) => res.sendFile(path.join(dist, 'index.html')));

app.listen(process.env.PORT || 3000, () => console.log('Kaflad site running'));
