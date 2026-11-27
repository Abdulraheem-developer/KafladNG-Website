import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { EMAILJS } from '../config.js';
import { useLocation } from 'react-router-dom';
import { CheckCircle, MapPin, Send, Loader2, Phone, Mail, Globe, Clock } from 'lucide-react';
import { S, CI } from '../data.js';
import { Rv, Hero, st } from '../ui.jsx';

const CI_ICONS = { mp: MapPin, ph: Phone, ml: Mail, gl: Globe, ck: Clock };
const SERVICES = [...S.map((s) => s.t), 'Multiple Services', 'Other'];

export default function Contact() {
  const { state } = useLocation();
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', service: state?.service || '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setStatus('sending');
    setError('');
    try {
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          from_name: form.name,
          company: form.company,
          reply_to: form.email,
          phone: form.phone,
          service: form.service,
          message: form.message,
        },
        { publicKey: EMAILJS.publicKey }
      );
      setStatus('sent');
    } catch (err) {
      console.error('Form submission error:', err);
      setError(`Error: ${err?.text || err?.message || 'Could not send'}`);
      setStatus('error');
    }
  }

  return (
    <>
      <Hero eyebrow="Contact Us" title={<>Let’s Start a <em>Conversation</em></>} text="Ready to strengthen your organization’s risk and compliance posture? We’re here to listen." image="/images/contact-hero.jpg" />
      <section className="sp">
        <div className="w g5">
          <Rv>
            {status === 'sent' ? (
              <div className="c" style={{ padding: '64px 0' }}>
                <div style={st('width:64px;height:64px;margin:0 auto 24px;background:#0D2B1E1a;color:var(--gd);display:flex;align-items:center;justify-content:center')}><CheckCircle size={32} /></div>
                <h3 style={st('font-weight:600;font-size:24px;color:var(--pr);margin-bottom:12px')}>Thank You</h3>
                <p className="mf">Thank you! We’ll be in touch within 24 hours.</p>
              </div>
            ) : (
              <>
                <h2 style={{ fontSize: 30 }}>Send Us an Inquiry</h2>
                <p className="mf" style={{ margin: '12px 0 32px' }}>Complete the form below and a member of our team will be in touch within 24 business hours.</p>
                <form id="f" onSubmit={submit}>
                  <div className="gr g2" style={{ gap: 20 }}>
                    <div><label>Full Name *</label><input required value={form.name} onChange={set('name')} placeholder="Your full name" /></div>
                    <div><label>Company / Organisation *</label><input required value={form.company} onChange={set('company')} placeholder="Your company name" /></div>
                    <div><label>Email Address *</label><input type="email" required value={form.email} onChange={set('email')} placeholder="you@company.com" /></div>
                    <div><label>Phone Number</label><input type="tel" value={form.phone} onChange={set('phone')} placeholder="+234..." /></div>
                  </div>
                  <label>Service of Interest *</label>
                  <select required value={form.service} onChange={set('service')}>
                    <option value="">Select a service area</option>
                    {SERVICES.map((x) => <option key={x}>{x}</option>)}
                  </select>
                  <label>Message *</label>
                  <textarea rows={5} required value={form.message} onChange={set('message')} placeholder="Tell us about your needs..." />
                  <button className="btn" type="submit" disabled={status === 'sending'} style={{ opacity: status === 'sending' ? 0.5 : 1 }}>
                    {status === 'sending' ? <><Loader2 className="ar" style={{ animation: 'spin 1s linear infinite' }} /> Sending...</> : <>Submit Inquiry <Send className="ar" /></>}
                  </button>
                  {status === 'error' && <p style={st('color:#EF4444;font-size:14px;margin-top:8px')}>{error} — please email us at info@kafladng.com</p>}
                  <p className="mf" style={{ fontSize: 12, marginTop: 12 }}>We typically respond within 24 business hours. Your information is kept strictly confidential.</p>
                </form>
              </>
            )}
          </Rv>

          <Rv className="cb">
            <h3 style={st('font-weight:600;font-size:20px;color:var(--gd);margin-bottom:32px')}>Contact Information</h3>
            {CI.map(([k, label, text, href]) => {
              const Icon = CI_ICONS[k];
              return (
                <div key={label} style={st('display:flex;gap:16px;align-items:flex-start;margin-bottom:32px')}>
                  <span style={st('color:var(--gd);margin-top:2px')}><Icon size={20} /></span>
                  <div>
                    <small>{label}</small>
                    {href ? <a className="cl" href={href}>{text}</a> : <p style={{ fontSize: 14, opacity: 0.8 }}>{text}</p>}
                  </div>
                </div>
              );
            })}
            <div style={st('border:1px solid #FAF8F51a;background:#FAF8F50d;padding:24px;text-align:center;margin-top:40px;font-size:14px')}>
              <div style={{ color: 'var(--gd)', marginBottom: 12 }}><MapPin size={32} /></div>
              <span style={{ opacity: 0.6 }}>Agege, Lagos</span><br />
              <span style={{ fontSize: 12, opacity: 0.4 }}>Ijaiye Medium Housing Estate</span>
            </div>
            <div style={st('margin-top:32px;padding-top:24px;border-top:1px solid #FAF8F51a;font-size:12px')}>
              <span style={{ opacity: 0.4 }}>Kaflad Nigeria Limited • RC No: 8894794</span><br />
              <span style={{ opacity: 0.3 }}>Incorporated under the Companies and Allied Matters Act 2020</span>
            </div>
          </Rv>
        </div>
      </section>
    </>
  );
}
