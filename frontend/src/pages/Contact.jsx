import { useState } from 'react';

const CONTACT_INFO = [
    { icon: '📧', color: 'rgba(139,92,246,.15)', title: 'Email Us', val: 'hello@resumeforge.in' },
    { icon: '📞', color: 'rgba(6,182,212,.15)', title: 'Call Us', val: '+91 80 4567 8900' },
    { icon: '📍', color: 'rgba(16,185,129,.15)', title: 'Visit Us', val: '100 Feet Road, Indiranagar, Bengaluru – 560038' },
    { icon: '⏰', color: 'rgba(245,158,11,.15)', title: 'Working Hours', val: 'Mon – Fri, 9AM – 7PM IST' },
];

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [sent, setSent] = useState(false);
    const up = (k, v) => setForm(p => ({ ...p, [k]: v }));
    const submit = e => { e.preventDefault(); setSent(true); };

    return (
        <main style={{ paddingTop: '70px', minHeight: '100vh' }}>
            <section style={{ padding: '70px 5% 60px', textAlign: 'center', background: 'var(--bg2)', borderBottom: '1px solid var(--border)' }}>
                <span className="section-tag">Contact Us</span>
                <h1 className="section-title" style={{ marginTop: 10 }}>We'd love to <span className="gradient-text">hear from you</span></h1>
                <p className="section-sub" style={{ maxWidth: 480, margin: '10px auto 0' }}>Have a question, feedback, or just want to say hello? Reach out — we respond within 24 hours.</p>
            </section>

            <section className="section">
                <div className="contact-grid">
                    {/* Info */}
                    <div className="contact-info">
                        {CONTACT_INFO.map(c => (
                            <div className="ci-item" key={c.title}>
                                <div className="ci-icon" style={{ background: c.color }}>{c.icon}</div>
                                <div><div className="ci-title">{c.title}</div><div className="ci-val">{c.val}</div></div>
                            </div>
                        ))}
                        <div style={{ background: 'var(--glass)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 20 }}>
                            <div style={{ fontWeight: 700, marginBottom: 12 }}>Follow Us</div>
                            <div style={{ display: 'flex', gap: 10 }}>
                                {[['🐦', 'Twitter'], ['💼', 'LinkedIn'], ['📘', 'Facebook'], ['📸', 'Instagram']].map(([icon, label]) => (
                                    <a key={label} href="#" title={label} style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--glass-b)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', transition: 'all .2s', cursor: 'pointer' }} className="social-btn">{icon}</a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="contact-form">
                        {sent ? (
                            <div style={{ textAlign: 'center', padding: '40px 0' }}>
                                <div style={{ fontSize: '3rem', marginBottom: 16 }}>🎉</div>
                                <h3 style={{ fontFamily: 'Poppins', fontWeight: 800, marginBottom: 10 }}>Message Sent!</h3>
                                <p style={{ color: 'var(--txt2)' }}>Thanks for reaching out. We'll get back to you within 24 hours.</p>
                            </div>
                        ) : (
                            <form onSubmit={submit}>
                                <h2 style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: '1.3rem', marginBottom: 24 }}>Send a Message</h2>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Full Name</label>
                                        <input className="form-input" value={form.name} placeholder="Your name" required onChange={e => up('name', e.target.value)} />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Email Address</label>
                                        <input className="form-input" type="email" value={form.email} placeholder="you@email.com" required onChange={e => up('email', e.target.value)} />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Subject</label>
                                    <select className="form-input" value={form.subject} onChange={e => up('subject', e.target.value)}>
                                        <option value="">Select a topic...</option>
                                        <option>General Inquiry</option>
                                        <option>Technical Support</option>
                                        <option>Billing & Payments</option>
                                        <option>Partnership</option>
                                        <option>Feature Request</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Message</label>
                                    <textarea className="form-input" rows={5} value={form.message} placeholder="Tell us how we can help..." required onChange={e => up('message', e.target.value)} />
                                </div>
                                <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '14px' }}>✉ Send Message</button>
                            </form>
                        )}
                    </div>
                </div>
            </section>
        </main>
    );
}
