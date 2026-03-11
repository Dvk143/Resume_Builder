import { Link } from 'react-router-dom';

const TEAM = [
    { name: 'Arjun Sharma', role: 'CEO & Co-Founder', av: 'AS', color: '#8b5cf6', emoji: '👨‍💼' },
    { name: 'Priya Reddy', role: 'CTO & Co-Founder', av: 'PR', color: '#06b6d4', emoji: '👩‍💻' },
    { name: 'Rohit Kumar', role: 'Head of Design', av: 'RK', color: '#10b981', emoji: '🎨' },
    { name: 'Sneha Patel', role: 'Head of AI/ML', av: 'SP', color: '#ec4899', emoji: '🤖' },
];

const VALUES = [
    { icon: '🎯', title: 'Mission First', desc: 'Every feature we build is laser-focused on helping job seekers land their dream roles.' },
    { icon: '🤝', title: 'User-Centric', desc: 'We listen to our users. Every update is driven by real feedback from our 2M+ community.' },
    { icon: '🔒', title: 'Privacy by Design', desc: 'Your data belongs to you. We never sell personal information and use bank-grade encryption.' },
    { icon: '🌍', title: 'India & Beyond', desc: 'Built for Indian job seekers but designed for the world. Supporting 12 languages.' },
];

const MILESTONES = [
    { year: '2021', text: 'ResumeForge launched with 5 templates and a dream to help every Indian job seeker.' },
    { year: '2022', text: 'Reached 100K users. Launched AI content enhancement and ATS scoring.' },
    { year: '2023', text: '500K resumes created. Expanded to cover letter builder and resume tracking.' },
    { year: '2024', text: '1M+ users. Launched Pro & Premium plans, personal resume websites.' },
    { year: '2025', text: '2M+ resumes created. Recognised as India\'s #1 resume builder.' },
];

export default function About() {
    return (
        <main style={{ paddingTop: '70px' }}>
            {/* Hero */}
            <section className="about-hero">
                <span className="section-tag">Our Story</span>
                <h1 className="section-title" style={{ marginTop: 12 }}>We are <span className="gradient-text">ResumeForge</span></h1>
                <p className="section-sub" style={{ maxWidth: 600, margin: '14px auto 32px' }}>
                    Born in Bengaluru in 2021, we're on a mission to democratize professional resume writing for every Indian job seeker — from freshers to seasoned executives.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
                    <Link to="/builder" className="btn btn-primary btn-lg">Build Your Resume</Link>
                    <Link to="/contact" className="btn btn-ghost btn-lg">Get in Touch</Link>
                </div>
            </section>

            {/* Stats */}
            <section className="stats-strip">
                <div className="stats-row">
                    {[['2M+', 'Resumes Created'], ['35+', 'Templates'], ['50+', 'Team Members'], ['12', 'Languages']].map(([v, l]) => (
                        <div key={l}><div className="stat-val">{v}</div><div className="stat-lbl">{l}</div></div>
                    ))}
                </div>
            </section>

            {/* Mission */}
            <section className="section">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center' }}>
                        <div>
                            <span className="section-tag">Our Mission</span>
                            <h2 className="section-title" style={{ marginTop: 12 }}>Every professional deserves a <span className="gradient-text">great resume</span></h2>
                            <p style={{ color: 'var(--txt2)', lineHeight: 1.8, marginBottom: 20 }}>
                                We believe your resume shouldn't be a barrier between you and your dream job. That's why we built ResumeForge — a platform where professional design meets AI intelligence, available to everyone regardless of background or resources.
                            </p>
                            <p style={{ color: 'var(--txt2)', lineHeight: 1.8 }}>
                                Our team of designers, engineers, and HR professionals work tirelessly to ensure every template, every AI suggestion, and every feature brings you closer to career success.
                            </p>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            {MILESTONES.map(m => (
                                <div key={m.year} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                                    <div style={{ background: 'rgba(139,92,246,.12)', color: 'var(--primary)', border: '1px solid rgba(139,92,246,.25)', padding: '4px 12px', borderRadius: 50, fontSize: '.78rem', fontWeight: 700, flexShrink: 0 }}>{m.year}</div>
                                    <div style={{ fontSize: '.88rem', color: 'var(--txt2)', lineHeight: 1.6, paddingTop: 4 }}>{m.text}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="section" style={{ paddingTop: 0 }}>
                <div className="container">
                    <div className="section-center">
                        <span className="section-tag">Our Values</span>
                        <h2 className="section-title">What drives <span className="gradient-text">everything we do</span></h2>
                    </div>
                    <div className="value-grid">
                        {VALUES.map(v => (
                            <div className="value-card" key={v.title}>
                                <div className="value-icon">{v.icon}</div>
                                <div><div className="value-title">{v.title}</div><div className="value-desc">{v.desc}</div></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="section" style={{ paddingTop: 0 }}>
                <div className="container">
                    <div className="section-center">
                        <span className="section-tag">The Team</span>
                        <h2 className="section-title">Meet the people <span className="gradient-text">behind ResumeForge</span></h2>
                    </div>
                    <div className="team-grid">
                        {TEAM.map(t => (
                            <div className="team-card" key={t.name}>
                                <div className="team-av" style={{ background: t.color }}>{t.emoji}</div>
                                <div className="team-name">{t.name}</div>
                                <div className="team-role">{t.role}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section" style={{ paddingTop: 0 }}>
                <div className="cta-banner">
                    <h2 className="cta-title">Join the <span className="gradient-text">ResumeForge</span> family</h2>
                    <p className="cta-sub">2 million+ professionals already trust us. Your turn.</p>
                    <div className="cta-btns">
                        <Link to="/signup" className="btn btn-primary btn-xl">🚀 Get Started Free</Link>
                        <Link to="/contact" className="btn btn-ghost btn-xl">Contact Us</Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
