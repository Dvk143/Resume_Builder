import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function CoverLetter() {
    const [generating, setGenerating] = useState(false);
    const [letter, setLetter] = useState('');

    const [jobTitle, setJobTitle] = useState('');
    const [companyName, setCompanyName] = useState('');
    const [skills, setSkills] = useState('');

    const handleGenerate = async () => {
        if (!jobTitle || !companyName) return alert('Please enter Job title and Company name');
        setGenerating(true);
        try {
            const res = await fetch('http://localhost:5000/api/ai/cover-letter', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ jobTitle, companyName, skills })
            });
            const data = await res.json();
            if (data.success) {
                setLetter(data.letter);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setGenerating(false);
        }
    };

    return (
        <main style={{ minHeight: '100vh', paddingTop: '100px', paddingBottom: '60px' }}>
            <div className="container" style={{ maxWidth: '900px' }}>
                <div className="section-center" style={{ marginBottom: '40px' }}>
                    <span className="section-tag" style={{ background: 'rgba(236,72,153,.15)', borderColor: 'rgba(236,72,153,.3)', color: 'var(--pink)' }}>Time Saver</span>
                    <h1 className="section-title">AI Cover <span className="gradient-text">Letter</span></h1>
                    <p className="section-sub">Generate tailored, personalized cover letters in seconds based on your resume and job description.</p>
                </div>

                <div className="glass flex-row" style={{ padding: '30px' }}>
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 600, color: 'var(--txt2)' }}>Job Title</label>
                            <input type="text" value={jobTitle} onChange={e => setJobTitle(e.target.value)} placeholder="e.g. Senior Frontend Engineer" style={{ width: '100%', background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: '8px', padding: '12px', color: 'var(--txt)' }} />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 600, color: 'var(--txt2)' }}>Company Name</label>
                            <input type="text" value={companyName} onChange={e => setCompanyName(e.target.value)} placeholder="e.g. Google" style={{ width: '100%', background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: '8px', padding: '12px', color: 'var(--txt)' }} />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 600, color: 'var(--txt2)' }}>Key Skills / Highlights</label>
                            <textarea value={skills} onChange={e => setSkills(e.target.value)} placeholder="e.g. React, Node.js, 4 years exp..." style={{ width: '100%', height: '100px', background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: '8px', padding: '12px', color: 'var(--txt)', resize: 'vertical' }}></textarea>
                        </div>
                        <button onClick={handleGenerate} className="btn btn-primary btn-lg" disabled={generating} style={{ width: '100%', background: 'linear-gradient(135deg, var(--pink), var(--primary))', boxShadow: '0 4px 20px rgba(236,72,153,.4)' }}>
                            {generating ? '✍️ Writing Magic...' : '✍️ Generate Cover Letter'}
                        </button>
                    </div>

                    <div style={{ flex: 1, background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: '12px', padding: '20px', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                            <h3 style={{ fontWeight: 600, color: 'var(--txt2)' }}>Generated Letter</h3>
                            {letter && <button className="btn btn-outline btn-sm" onClick={() => navigator.clipboard.writeText(letter)}>📋 Copy</button>}
                        </div>
                        {letter ? (
                            <div style={{ whiteSpace: 'pre-wrap', color: 'var(--txt)', fontSize: '0.95rem', overflowY: 'auto' }}>{letter}</div>
                        ) : (
                            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.2)', textAlign: 'center', padding: '20px' }}>
                                Fill in details and click generate to see your customized cover letter preview here.
                            </div>
                        )}
                    </div>
                </div>

                <div style={{ textAlign: 'center', marginTop: '40px' }}>
                    <Link to="/" className="btn btn-ghost">← Back to Home</Link>
                </div>
            </div>
        </main>
    );
}
