import { Link } from 'react-router-dom';

const PLANS = [
    {
        name: 'Free', price: '₹0', period: 'Forever free', featured: false, tag: null,
        features: [
            { yes: true, text: '3 Resume Templates' },
            { yes: true, text: '1 Active Resume' },
            { yes: true, text: 'PDF Download' },
            { yes: true, text: 'Basic ATS Check' },
            { yes: false, text: 'AI Content Enhancer' },
            { yes: false, text: 'Cover Letter Builder' },
            { yes: false, text: 'Resume Tracking' },
            { yes: false, text: 'Priority Support' },
        ],
        btn: 'Get Started Free', to: '/signup', style: 'btn-ghost',
    },
    {
        name: 'Pro', price: '₹299', period: 'per month', featured: true, tag: 'Most Popular',
        features: [
            { yes: true, text: 'All 35+ Templates' },
            { yes: true, text: 'Unlimited Resumes' },
            { yes: true, text: 'PDF & DOCX Download' },
            { yes: true, text: 'Advanced ATS Checker' },
            { yes: true, text: 'AI Content Enhancer' },
            { yes: true, text: 'Cover Letter Builder' },
            { yes: false, text: 'Resume Tracking' },
            { yes: false, text: 'Priority Support' },
        ],
        btn: 'Start Pro Trial', to: '/signup', style: 'btn-primary',
    },
    {
        name: 'Premium', price: '₹599', period: 'per month', featured: false, tag: null,
        features: [
            { yes: true, text: 'All 35+ Templates' },
            { yes: true, text: 'Unlimited Resumes' },
            { yes: true, text: 'PDF, DOCX & HTML' },
            { yes: true, text: 'Advanced ATS Checker' },
            { yes: true, text: 'AI Content Enhancer' },
            { yes: true, text: 'Cover Letter Builder' },
            { yes: true, text: 'Resume Tracking' },
            { yes: true, text: 'Priority Support' },
        ],
        btn: 'Go Premium', to: '/signup', style: 'btn-cyan',
    },
];

const FAQ = [
    { q: 'Can I use ResumeForge for free?', a: 'Yes! Our free plan includes 3 templates, 1 active resume, and PDF download. No credit card required.' },
    { q: 'Are the templates ATS-friendly?', a: 'Absolutely. All templates are tested against major ATS systems including Workday, Greenhouse, and Lever.' },
    { q: 'Can I cancel anytime?', a: 'Yes. You can cancel your Pro or Premium subscription at any time with no questions asked.' },
    { q: 'How does the AI feature work?', a: 'Our AI analyzes your experience and suggests improvements, keywords, and action verbs tailored to your target role.' },
    { q: 'Do I get a refund if I\'m not satisfied?', a: 'We offer a 7-day money-back guarantee for all paid plans. Simply contact our support team.' },
    { q: 'Can I download in multiple formats?', a: 'Pro plan gets PDF and DOCX. Premium plan adds HTML export and a personal resume website URL.' },
];

function FAQItem({ q, a }) {
    const [open, setOpen] = useState(false);
    return (
        <div className={`faq-item ${open ? 'open' : ''}`}>
            <div className="faq-q" onClick={() => setOpen(o => !o)}>
                <span>{q}</span>
                <div className="faq-icon">+</div>
            </div>
            <div className="faq-a">{a}</div>
        </div>
    );
}

import { useState } from 'react';

export default function Pricing() {
    const [annual, setAnnual] = useState(false);
    return (
        <main style={{ paddingTop: '70px', minHeight: '100vh' }}>
            <section style={{ padding: '70px 5% 60px', textAlign: 'center', background: 'var(--bg2)', borderBottom: '1px solid var(--border)' }}>
                <span className="section-tag">Pricing</span>
                <h1 className="section-title" style={{ marginTop: 10 }}>Simple, <span className="gradient-text">Transparent</span> Pricing</h1>
                <p className="section-sub" style={{ maxWidth: 500, margin: '10px auto 28px' }}>Start free, upgrade when you're ready. No hidden fees, cancel anytime.</p>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, background: 'var(--glass)', border: '1px solid var(--border)', borderRadius: 50, padding: '6px 8px' }}>
                    <span style={{ padding: '6px 16px', borderRadius: 50, fontSize: '.85rem', fontWeight: 600, cursor: 'pointer', background: !annual ? 'var(--primary)' : 'transparent', color: !annual ? '#fff' : 'var(--txt2)', transition: 'all .2s' }} onClick={() => setAnnual(false)}>Monthly</span>
                    <span style={{ padding: '6px 16px', borderRadius: 50, fontSize: '.85rem', fontWeight: 600, cursor: 'pointer', background: annual ? 'var(--primary)' : 'transparent', color: annual ? '#fff' : 'var(--txt2)', transition: 'all .2s' }} onClick={() => setAnnual(true)}>Annual <span style={{ fontSize: '.72rem', color: 'var(--green)' }}>Save 40%</span></span>
                </div>
            </section>

            <section className="section">
                <div className="pricing-grid">
                    {PLANS.map(p => (
                        <div className={`price-card ${p.featured ? 'featured' : ''}`} key={p.name}>
                            {p.tag && <div className="price-tag">{p.tag}</div>}
                            <div className="plan-name">{p.name}</div>
                            <div className="plan-price">{annual && p.price !== '₹0' ? `₹${parseInt(p.price.slice(1)) * .6 * 12 | 0}` : p.price}<span>/mo</span></div>
                            <div className="plan-period">{annual && p.price !== '₹0' ? 'billed annually' : p.period}</div>
                            <ul className="plan-features">
                                {p.features.map((f, i) => (
                                    <li key={i} className={f.yes ? 'yes' : ''}>
                                        <span className={`check ${f.yes ? 'y' : 'n'}`}>{f.yes ? '✓' : '✕'}</span>{f.text}
                                    </li>
                                ))}
                            </ul>
                            <Link to={p.to} className={`btn ${p.style}`} style={{ width: '100%', justifyContent: 'center' }}>{p.btn}</Link>
                        </div>
                    ))}
                </div>
            </section>

            <section className="section" style={{ paddingTop: 0 }}>
                <div className="section-center">
                    <span className="section-tag">FAQ</span>
                    <h2 className="section-title">Frequently Asked <span className="gradient-text">Questions</span></h2>
                </div>
                <div className="faq-list">
                    {FAQ.map(f => <FAQItem key={f.q} q={f.q} a={f.a} />)}
                </div>
            </section>

            <section className="section" style={{ paddingTop: 0 }}>
                <div className="cta-banner">
                    <h2 className="cta-title">Start for free today</h2>
                    <p className="cta-sub">No credit card needed. Upgrade whenever you're ready.</p>
                    <div className="cta-btns">
                        <Link to="/builder" className="btn btn-primary btn-xl">🚀 Build My Resume</Link>
                        <Link to="/contact" className="btn btn-ghost btn-xl">Talk to Sales</Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
