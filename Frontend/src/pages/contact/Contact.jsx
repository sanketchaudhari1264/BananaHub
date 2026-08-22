import { useState } from 'react';
import './Contact.css';

const content = {
  mr: {
    eyebrow: 'संपर्क',
    title: 'आमच्याशी बोला',
    subtitle: 'कोणताही प्रश्न असल्यास किंवा उत्पादनांबद्दल माहिती हवी असल्यास संपर्क साधा.',
    formTitle: 'संदेश पाठवा',
    namePlaceholder: 'तुमचे नाव',
    phonePlaceholder: 'मोबाईल नंबर',
    messagePlaceholder: 'तुमचा संदेश किंवा प्रश्न...',
    submit: 'संदेश पाठवा',
    sending: 'पाठवत आहे...',
    successMsg: '✅ संदेश यशस्वीरित्या पाठवला! आम्ही लवकरच संपर्क करू.',
    contactTitle: 'थेट संपर्क',
    whatsapp: 'WhatsApp वर संदेश पाठवा',
    call: 'कॉल करा',
    location: 'पत्ता',
    hours: 'वेळ',
    hoursText: 'सोमवार – शनिवार, सकाळी ९ ते संध्याकाळी ७',
  },
  en: {
    eyebrow: 'Contact',
    title: 'Talk to Us',
    subtitle: 'Have a question or need product information? Reach out to us.',
    formTitle: 'Send a Message',
    namePlaceholder: 'Your Name',
    phonePlaceholder: 'Mobile Number',
    messagePlaceholder: 'Your message or question...',
    submit: 'Send Message',
    sending: 'Sending...',
    successMsg: '✅ Message sent successfully! We will contact you soon.',
    contactTitle: 'Direct Contact',
    whatsapp: 'Message on WhatsApp',
    call: 'Call Now',
    location: 'Address',
    hours: 'Hours',
    hoursText: 'Monday – Saturday, 9 AM to 7 PM',
  },
};

export default function Contact({ lang }) {
  const t = content[lang];
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    await new Promise((r) => setTimeout(r, 1200));
    setStatus('success');
    setForm({ name: '', phone: '', message: '' });
  };

  return (
    <div className="contact-page">
      <section className="page-hero">
        <div className="container">
          <span className="page-hero__eyebrow">{t.eyebrow}</span>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
      </section>

      <section className="contact-section">
        <div className="container contact-grid">
          <div className="contact-form-card">
            <h2>{t.formTitle}</h2>
            {status === 'success' ? (
              <div className="contact-success">{t.successMsg}</div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <input name="name" type="text" placeholder={t.namePlaceholder} value={form.name} onChange={handleChange} required />
                <input name="phone" type="tel" placeholder={t.phonePlaceholder} value={form.phone} onChange={handleChange} required />
                <textarea name="message" placeholder={t.messagePlaceholder} value={form.message} onChange={handleChange} rows={5} required />
                <button type="submit" className="contact-submit" disabled={status === 'sending'}>{status === 'sending' ? t.sending : t.submit}</button>
              </form>
            )}
          </div>

          <div className="contact-info-col">
            <div className="contact-info-card">
              <h2>{t.contactTitle}</h2>
              <div className="contact-person">
                <div className="contact-avatar">SC</div>
                <div>
                  <strong>Sanket Atish Chaudhari</strong>
                  <span>BananaHub Founder</span>
                </div>
              </div>
              <div className="contact-details">
                <div className="contact-detail-row">
                  <span className="contact-detail-icon">📍</span>
                  <div>
                    <small>{t.location}</small>
                    <strong>Pilkheda, Jalgaon, Maharashtra</strong>
                  </div>
                </div>
                <div className="contact-detail-row">
                  <span className="contact-detail-icon">🕐</span>
                  <div>
                    <small>{t.hours}</small>
                    <strong>{t.hoursText}</strong>
                  </div>
                </div>
              </div>
              <div className="contact-buttons">
                <a href="https://wa.me/917620183105" target="_blank" rel="noopener noreferrer" className="contact-btn contact-btn--whatsapp">💬 {t.whatsapp}</a>
                <a href="tel:7620183105" className="contact-btn contact-btn--call">📞 {t.call}: 7620183105</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
