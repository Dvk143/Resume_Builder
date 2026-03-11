import { Link } from 'react-router-dom';

const BENEFITS = [
    { icon: '🎯', color: '#8b5cf6', bg: 'rgba(139,92,246,.12)', title: 'Recruiter-Approved Templates', desc: 'Every template is designed with HR experts and passes all major ATS systems automatically.' },
    { icon: '⏱️', color: '#06b6d4', bg: 'rgba(6,182,212,.12)', title: 'Done in 15 Minutes', desc: 'Smart auto-fill, AI suggestions, and guided steps get you job-ready faster than ever.' },
    { icon: '💼', color: '#10b981', bg: 'rgba(16,185,129,.12)', title: 'Land More Interviews', desc: 'Our users report 85% higher callback rates. Over 1 million interviews landed.' },
];

const FEATURES = [
    { icon: '📋', title: '35+ Template Designs', sub: 'ATS-friendly, pro-crafted layouts', bg: 'linear-gradient(135deg,rgba(139,92,246,.15),rgba(99,102,241,.1))', link: '/templates' },
    { icon: '🤖', title: 'AI Content Enhancer', sub: 'Smart suggestions for every section', bg: 'linear-gradient(135deg,rgba(6,182,212,.15),rgba(14,165,233,.1))', link: '/ai-enhancer' },
    { icon: '🔍', title: 'ATS Resume Checker', sub: 'Score & optimize for job descriptions', bg: 'linear-gradient(135deg,rgba(16,185,129,.15),rgba(5,150,105,.1))', link: '/ats-checker' },
    { icon: '✍️', title: 'AI Cover Letter', sub: 'Generate tailored letters in seconds', bg: 'linear-gradient(135deg,rgba(236,72,153,.15),rgba(219,39,119,.1))', link: '/cover-letter' },
    { icon: '🌐', title: 'Personal Resume Site', sub: 'Share via a custom URL', bg: 'linear-gradient(135deg,rgba(245,158,11,.15),rgba(217,119,6,.1))', link: '/personal-site' },
    { icon: '📊', title: 'Resume Tracking', sub: 'Know when employers view yours', bg: 'linear-gradient(135deg,rgba(239,68,68,.15),rgba(220,38,38,.1))', link: '/resume-tracking' },
];

const STEPS = [
    { emoji: '🎨', title: 'Pick a Template', desc: 'Browse 35+ designs by industry and style' },
    { emoji: '✏️', title: 'Fill Your Details', desc: 'Enter info with AI-guided prompts' },
    { emoji: '🤖', title: 'AI Enhancement', desc: 'Let AI polish and optimize your content' },
    { emoji: '🚀', title: 'Download & Apply', desc: 'Export as PDF and start applying today' },
];

const TESTIMONIALS = [
    { text: 'I got 3 interview calls within a week of using ResumeForge. The AI suggestions were incredibly accurate for my field.', name: 'Priya Sharma', role: 'Data Scientist at Flipkart', stars: 5, av: 'PS', color: '#8b5cf6' },
    { text: 'The templates are stunning and the live preview feature made it so easy to customize everything to my taste.', name: 'Rahul Mehta', role: 'Product Manager at Swiggy', stars: 5, av: 'RM', color: '#06b6d4' },
    { text: 'As a fresher, I was clueless about resumes. ResumeForge guided me step by step. Landed my first job at TCS!', name: 'Anjali Nair', role: 'Software Engineer at TCS', stars: 5, av: 'AN', color: '#10b981' },
    { text: 'Downloaded multiple versions for different roles. The ATS checker helped me rank higher and get noticed.', name: 'Karthik Reddy', role: 'DevOps Engineer at Infosys', stars: 5, av: 'KR', color: '#ec4899' },
    { text: 'The cover letter builder is a game changer! Saved hours of effort. Top-notch product from an Indian startup.', name: 'Sneha Patel', role: 'HR executive at Wipro', stars: 5, av: 'SP', color: '#f59e0b' },
    { text: 'Beautiful dark-themed builder that is intuitive and powerful. My resume finally looks like it belongs in 2026!', name: 'Vikram Singh', role: 'UI/UX Designer at Razorpay', stars: 5, av: 'VS', color: '#ef4444' },
];

const STATS = [
    { val: '2M+', lbl: 'Resumes Created' },
    { val: '35+', lbl: 'Templates' },
    { val: '4.8★', lbl: 'User Rating' },
    { val: '85%', lbl: 'Interview Rate' },
];

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-grid">
                <div>
                    <div className="footer-brand-name"><span>📄</span> ResumeForge</div>
                    <p className="footer-desc">India's most loved resume builder. Create stunning, job-winning resumes in minutes with AI power.</p>
                    <div className="footer-socials">
                        {['🐦', '💼', '📘', '📸'].map((i, k) => <a key={k} href="#" className="social-btn">{i}</a>)}
                    </div>
                </div>
                {[
                    { title: 'Product', links: ['Templates', 'Resume Builder', 'AI Features', 'Cover Letter', 'Pricing'] },
                    { title: 'Company', links: ['About Us', 'Blog', 'Careers', 'Press', 'Partners'] },
                    { title: 'Support', links: ['Help Center', 'Contact Us', 'Privacy Policy', 'Terms of Use', 'Cookie Policy'] },
                ].map(col => (
                    <div key={col.title}>
                        <div className="footer-col-title">{col.title}</div>
                        <ul className="footer-links">{col.links.map(l => <li key={l}><a href="#">{l}</a></li>)}</ul>
                    </div>
                ))}
            </div>
            <div className="footer-bottom">
                <span>© 2026 ResumeForge. All rights reserved.</span>
                <span>🇮🇳 Made with ❤️ in India</span>
            </div>
        </footer>
    );
}

export default function Home() {
    return (
        <main>
            {/* HERO */}
            <section className="hero">
                <div className="hero-grid">
                    <div>
                        <div className="hero-eyebrow anim-1">🇮🇳 &nbsp;India's #1 Resume Builder — Trusted by 2M+ Professionals</div>
                        <h1 className="hero-title anim-2">
                            Build a Resume<br />
                            That <span className="gradient-text">Gets You Hired</span>
                        </h1>
                        <p className="hero-desc anim-3">
                            Recruiter-approved templates, AI-powered content suggestions, and step-by-step guidance — all in one place. Create your perfect resume in under 15 minutes.
                        </p>
                        <div className="hero-cta anim-4">
                            <Link to="/builder" className="btn btn-primary btn-xl">✨ Create Free Resume</Link>
                            <Link to="/templates" className="btn btn-ghost btn-xl">Browse Templates →</Link>
                        </div>
                        <div className="hero-trust anim-4">
                            <div className="trust-pill">
                                <span className="stars">★★★★★</span>
                                <span style={{ fontWeight: 700 }}>4.8</span>
                                <span style={{ color: 'var(--txt2)' }}>from 16K reviews</span>
                            </div>
                            <div className="trust-pill">🚀 <span style={{ fontWeight: 700 }}>2M+</span> <span style={{ color: 'var(--txt2)' }}>resumes built</span></div>
                        </div>
                    </div>

                    <div className="hero-visual">
                        <div className="resume-card">
                            <div className="ai-tag">✨ AI Enhanced</div>
                            <div className="rc-top">
                                <div className="rc-avatar">KC</div>
                                <div>
                                    <div className="rc-name">Karthik Chaudhary</div>
                                    <div className="rc-role">Senior Software Engineer</div>
                                </div>
                            </div>
                            {[['Experience', 90, 75, 60], ['Skills', 85, 70], ['Education', 80]].map(([label, ...widths]) => (
                                <div className="rc-section" key={label}>
                                    <div className="rc-label">{label}</div>
                                    {widths.map((w, i) => <div className="rc-bar" key={i}><div className="rc-fill" style={{ width: `${w}%` }} /></div>)}
                                </div>
                            ))}
                            <div style={{ display: 'flex', gap: 7, marginTop: 14 }}>
                                {['#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'].map(c => (
                                    <div key={c} style={{ width: 18, height: 18, borderRadius: '50%', background: c, cursor: 'pointer', border: c === '#8b5cf6' ? '2.5px solid #fff' : 'none' }} />
                                ))}
                            </div>
                        </div>
                        <div className="float-chip chip1">
                            <div className="chip-icon" style={{ background: 'rgba(16,185,129,.15)' }}>✅</div>
                            <div><div style={{ fontSize: '.7rem', color: 'var(--txt2)' }}>ATS Score</div><div style={{ color: 'var(--green)', fontWeight: 700 }}>95% Match</div></div>
                        </div>
                        <div className="float-chip chip2">
                            <div className="chip-icon" style={{ background: 'rgba(139,92,246,.15)' }}>📄</div>
                            <div><div style={{ fontSize: '.7rem', color: 'var(--txt2)' }}>Interviews</div><div style={{ color: 'var(--primary)', fontWeight: 700 }}>3 this week</div></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* STATS */}
            <section className="stats-strip">
                <div className="stats-row">
                    {STATS.map(s => <div key={s.val}><div className="stat-val">{s.val}</div><div className="stat-lbl">{s.lbl}</div></div>)}
                </div>
            </section>

            {/* BENEFITS */}
            <section className="section">
                <div className="container">
                    <div className="section-center">
                        <span className="section-tag">Why ResumeForge?</span>
                        <h2 className="section-title">Create a resume that <span className="gradient-text">gets results</span></h2>
                        <p className="section-sub">Our platform combines stunning design with AI intelligence to help you land your dream job faster.</p>
                    </div>
                    <div className="benefit-grid">
                        {BENEFITS.map(b => (
                            <div className="benefit-card" key={b.title}>
                                <div className="b-icon" style={{ background: b.bg }}>{b.icon}</div>
                                <h3 className="b-title">{b.title}</h3>
                                <p className="b-desc">{b.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FEATURES */}
            <section className="section" id="features" style={{ paddingTop: 0 }}>
                <div className="container">
                    <div className="section-center">
                        <span className="section-tag">All-In-One Platform</span>
                        <h2 className="section-title">6 features to <span className="gradient-text">boost your career</span></h2>
                    </div>
                    <div className="features-grid">
                        {FEATURES.map(f => (
                            <Link to={f.link} className="feat-card" key={f.title} style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
                                <div className="feat-img" style={{ background: f.bg }}><span>{f.icon}</span></div>
                                <div className="feat-body">
                                    <div className="feat-title">{f.title}</div>
                                    <div className="feat-sub">{f.sub}</div>
                                </div>
                            </Link>
                        ))}
                    </div>
                    <div style={{ textAlign: 'center', marginTop: 44 }}>
                        <Link to="/builder" className="btn btn-primary btn-lg">Choose a Template →</Link>
                    </div>
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="section steps-bg" id="how-it-works">
                <div className="container">
                    <div className="section-center">
                        <span className="section-tag">Simple Process</span>
                        <h2 className="section-title">Ready in <span className="gradient-text">4 easy steps</span></h2>
                        <p className="section-sub">No design skills needed. Our guided workflow does the heavy lifting.</p>
                    </div>
                    <div className="steps-row">
                        {STEPS.map((s, i) => (
                            <div className="step-card" key={i}>
                                <div className="step-num">{s.emoji}</div>
                                <h3 className="step-title">{s.title}</h3>
                                <p className="step-desc">{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* TESTIMONIALS */}
            <section className="section">
                <div className="container">
                    <div className="section-center">
                        <span className="section-tag">Success Stories</span>
                        <h2 className="section-title">Loved by <span className="gradient-text">job seekers</span> across India</h2>
                    </div>
                    <div className="testi-grid">
                        {TESTIMONIALS.map(t => (
                            <div className="testi-card" key={t.name}>
                                <div className="testi-stars">{'★'.repeat(t.stars)}</div>
                                <p className="testi-text">"{t.text}"</p>
                                <div className="testi-author">
                                    <div className="testi-av" style={{ background: t.color }}>{t.av}</div>
                                    <div><div className="testi-name">{t.name}</div><div className="testi-role">{t.role}</div></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section" style={{ paddingTop: 0 }}>
                <div className="cta-banner">
                    <h2 className="cta-title">Ready to land your <span className="gradient-text">dream job?</span></h2>
                    <p className="cta-sub">Join 2 million+ professionals. Free forever, no credit card required.</p>
                    <div className="cta-btns">
                        <Link to="/signup" className="btn btn-primary btn-xl">🚀 Get Started Free</Link>
                        <Link to="/pricing" className="btn btn-ghost btn-xl">View Pricing</Link>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
