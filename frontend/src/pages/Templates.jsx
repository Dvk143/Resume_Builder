import { useState } from 'react';
import { Link } from 'react-router-dom';

const TEMPLATES = [
    { id: 1, name: 'Classic Professional', cat: 'Professional', color: '#8b5cf6', popular: true },
    { id: 2, name: 'Modern Creative', cat: 'Creative', color: '#06b6d4', popular: true },
    { id: 3, name: 'Executive Bold', cat: 'Executive', color: '#ef4444', popular: false },
    { id: 4, name: 'Minimal Clean', cat: 'Minimal', color: '#10b981', popular: true },
    { id: 5, name: 'Tech Focused', cat: 'Technical', color: '#3b82f6', popular: false },
    { id: 6, name: 'Academic Scholar', cat: 'Academic', color: '#f59e0b', popular: false },
    { id: 7, name: 'Corporate Elite', cat: 'Professional', color: '#1d4ed8', popular: false },
    { id: 8, name: 'Creative Spark', cat: 'Creative', color: '#ec4899', popular: true },
    { id: 9, name: 'Engineering Pro', cat: 'Technical', color: '#0891b2', popular: false },
];
const CATS = ['All', 'Professional', 'Creative', 'Executive', 'Minimal', 'Technical', 'Academic'];

function TemplateMock({ color }) {
    return (
        <div className="t-mock">
            <div className="t-mock-head" style={{ background: color }} />
            <div className="t-mock-body">
                <div className="t-mock-side" style={{ background: `${color}12` }}>
                    {[80, 60, 70, 50, 65].map((w, i) => <div key={i} className="t-bar" style={{ width: `${w}%`, background: `${color}40` }} />)}
                </div>
                <div className="t-mock-main">
                    {[90, 70, 80, 55, 75, 60, 85].map((w, i) => <div key={i} className="t-bar" style={{ width: `${w}%` }} />)}
                </div>
            </div>
        </div>
    );
}

export default function Templates() {
    const [cat, setCat] = useState('All');
    const filtered = cat === 'All' ? TEMPLATES : TEMPLATES.filter(t => t.cat === cat);
    return (
        <main style={{ paddingTop: '70px', minHeight: '100vh' }}>
            <section style={{ padding: '60px 5% 44px', textAlign: 'center', background: 'var(--bg2)', borderBottom: '1px solid var(--border)' }}>
                <span className="section-tag">35+ Designs</span>
                <h1 className="section-title" style={{ marginTop: 10 }}>Choose Your <span className="gradient-text">Perfect Template</span></h1>
                <p className="section-sub" style={{ maxWidth: 520, margin: '10px auto 0' }}>All templates are ATS-friendly, recruiter-approved, and fully customizable in real-time.</p>
            </section>
            <section className="section">
                <div className="container">
                    <div className="template-filters">
                        {CATS.map(c => <button key={c} onClick={() => setCat(c)} className={`filter-btn ${cat === c ? 'active' : ''}`}>{c}</button>)}
                    </div>
                    <div className="template-grid">
                        {filtered.map(t => (
                            <div className="t-card" key={t.id}>
                                <div className="t-preview" style={{ background: `${t.color}0d` }}>
                                    <TemplateMock color={t.color} />
                                    {t.popular && <span className="popular-tag">⭐ Popular</span>}
                                </div>
                                <div className="t-info">
                                    <div>
                                        <div className="t-name">{t.name}</div>
                                        <div className="t-cat" style={{ color: t.color }}>{t.cat}</div>
                                    </div>
                                    <Link to={`/builder?template=${t.id}`} className="btn btn-primary btn-sm">Use This →</Link>
                                </div>
                            </div>
                        ))}
                    </div>
                    {filtered.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--txt2)' }}>No templates in this category yet.</div>
                    )}
                    <div style={{ textAlign: 'center', marginTop: 52 }}>
                        <Link to="/builder" className="btn btn-primary btn-lg">Start Building Your Resume →</Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
