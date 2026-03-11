import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const COLORS = { 1: '#8b5cf6', 2: '#06b6d4', 3: '#ef4444', 4: '#10b981', 5: '#3b82f6', 6: '#f59e0b' };

function ResumeDoc({ d }) {
    const color = COLORS[d.template] || '#8b5cf6';
    return (
        <div className="rp-doc" style={{ margin: '0 auto', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}>
            <div className="rp-head" style={{ background: `linear-gradient(135deg,${color},${color}bb)` }}>
                <div className="rp-hname">{d.fullName || 'Your Name'}</div>
                <div className="rp-hrole">{d.jobTitle || 'Job Title'}</div>
                <div className="rp-hcontacts">
                    {d.email && <span className="rp-hc">✉ {d.email}</span>}
                    {d.phone && <span className="rp-hc">📞 {d.phone}</span>}
                    {d.location && <span className="rp-hc">📍 {d.location}</span>}
                    {d.website && <span className="rp-hc">🔗 {d.website}</span>}
                </div>
            </div>
            <div className="rp-body">
                <div className="rp-side">
                    {d.skills?.length > 0 && (
                        <div className="rp-sec">
                            <div className="rp-sec-title" style={{ color, borderColor: color }}>Skills</div>
                            {d.skills.map((s, i) => (
                                <div key={i}><div className="rp-skill-name">{s}</div>
                                    <div className="rp-skill-bar"><div className="rp-skill-fill" style={{ width: `${90 - i * 5}%`, background: color }} /></div>
                                </div>
                            ))}
                        </div>
                    )}
                    {d.education?.length > 0 && (
                        <div className="rp-sec">
                            <div className="rp-sec-title" style={{ color, borderColor: color }}>Education</div>
                            {d.education.map((e, i) => (
                                <div className="rp-edu-item" key={i}>
                                    <div className="rp-edu-deg">{e.degree}</div>
                                    <div className="rp-edu-sch">{e.school}</div>
                                    <div className="rp-edu-sch" style={{ color: '#94a3b8' }}>{e.year}</div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                <div className="rp-main-col">
                    {d.summary && (
                        <div className="rp-sec">
                            <div className="rp-sec-title" style={{ color, borderColor: color }}>Professional Summary</div>
                            <p className="rp-exp-desc">{d.summary}</p>
                        </div>
                    )}
                    {d.experience?.length > 0 && (
                        <div className="rp-sec">
                            <div className="rp-sec-title" style={{ color, borderColor: color }}>Work Experience</div>
                            {d.experience.map((e, i) => (
                                <div className="rp-exp-item" key={i}>
                                    <div className="rp-exp-title">{e.role}</div>
                                    <div className="rp-exp-meta">{e.company} &nbsp;|&nbsp; {e.duration}</div>
                                    <div className="rp-exp-desc">{e.desc}</div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function ViewResume() {
    const { id } = useParams();
    const [d, setD] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`http://localhost:5000/api/resume/${id}`)
            .then(res => res.json())
            .then(data => {
                if (data.success) setD(data.resume);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [id]);

    if (loading) return <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div className="loader"></div></div>;
    if (!d) return <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}><h1>404</h1><p>Resume not found</p><Link to="/" className="btn btn-primary">Back Home</Link></div>;

    return (
        <main style={{ minHeight: '100vh', background: 'var(--bg)', padding: '50px 20px' }}>
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                <Link to="/" className="nav-logo" style={{ marginBottom: '20px', display: 'inline-flex' }}>📄 ResumeForge</Link>
            </div>
            <ResumeDoc d={d} />
            <div style={{ textAlign: 'center', marginTop: '40px' }}>
                <button onClick={() => window.print()} className="btn btn-primary">Download as PDF</button>
            </div>
        </main>
    );
}
