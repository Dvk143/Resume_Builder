import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';

const COLORS = { 1: '#8b5cf6', 2: '#06b6d4', 3: '#ef4444', 4: '#10b981', 5: '#3b82f6', 6: '#f59e0b' };

const INIT = {
    fullName: 'Karthik Chaudhary', jobTitle: 'Senior Software Engineer',
    email: 'karthik@email.com', phone: '+91 98765 43210',
    location: 'Bengaluru, India', website: 'linkedin.com/in/karthik',
    summary: 'Experienced software engineer with 5+ years building scalable web applications using React and Node.js. Passionate about clean code and delivering high-impact solutions.',
    experience: [
        { role: 'Senior Software Engineer', company: 'Tech Corp India', duration: '2022 – Present', desc: 'Led microservices development serving 1M+ users. Improved system performance by 40% through optimization.' },
        { role: 'Software Engineer', company: 'StartupXYZ', duration: '2020 – 2022', desc: 'Built React frontend applications and collaborated with cross-functional teams to ship product features on time.' },
    ],
    education: [{ degree: 'B.Tech – Computer Science', school: 'IIT Bangalore', year: '2016 – 2020' }],
    skills: ['React.js', 'Node.js', 'Python', 'AWS', 'Docker', 'TypeScript', 'SQL', 'MongoDB'],
    languages: ['English', 'Hindi', 'Telugu'],
    template: 1,
};

function ResumeDoc({ d }) {
    const color = COLORS[d.template] || '#8b5cf6';
    return (
        <div className="rp-doc">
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
                    {d.languages?.length > 0 && (
                        <div className="rp-sec">
                            <div className="rp-sec-title" style={{ color, borderColor: color }}>Languages</div>
                            {d.languages.map((l, i) => <div key={i} style={{ fontSize: '9px', color: '#475569', marginBottom: 4 }}>• {l}</div>)}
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

export default function Builder() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const resumeId = searchParams.get('id');

    const [d, setD] = useState(INIT);
    const [tab, setTab] = useState('Personal');
    const [skillInput, setSkillInput] = useState('');
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        if (resumeId) {
            fetch(`http://localhost:5000/api/resume/${resumeId}`)
                .then(res => res.json())
                .then(data => {
                    if (data.success) setD(data.resume);
                })
                .catch(err => console.error('Fetch error:', err));
        }
    }, [resumeId]);

    const up = (k, v) => setD(p => ({ ...p, [k]: v }));
    const upExp = (i, k, v) => { const a = [...d.experience]; a[i] = { ...a[i], [k]: v }; up('experience', a); };
    const upEdu = (i, k, v) => { const a = [...d.education]; a[i] = { ...a[i], [k]: v }; up('education', a); };
    const addSkill = () => { if (skillInput.trim()) { up('skills', [...d.skills, skillInput.trim()]); setSkillInput(''); } };
    const rmSkill = s => up('skills', d.skills.filter(x => x !== s));

    const save = async () => {
        try {
            const url = resumeId ? `http://localhost:5000/api/resume/${resumeId}` : 'http://localhost:5000/api/resume/create';
            const method = resumeId ? 'PUT' : 'POST';
            
            const res = await fetch(url, { 
                method, 
                headers: { 'Content-Type': 'application/json' }, 
                body: JSON.stringify(d) 
            });
            const data = await res.json();
            if (data.success && !resumeId) {
                navigate(`/builder?id=${data.resumeId}`);
            }
        } catch (e) {
            console.error('Save error:', e);
        }
        setSaved(true); setTimeout(() => setSaved(false), 2500);
    };

    const inp = (label, key, ph, multi = false) => (
        <div className="form-group">
            <label className="form-label">{label}</label>
            {multi
                ? <textarea className="form-input" rows={3} value={d[key]} placeholder={ph} onChange={e => up(key, e.target.value)} />
                : <input className="form-input" value={d[key]} placeholder={ph} onChange={e => up(key, e.target.value)} />
            }
        </div>
    );

    return (
        <div className="builder-page">
            <div className="builder-wrap">
                {/* Form */}
                <div className="b-panel">
                    {/* Color pickers */}
                    <div style={{ marginBottom: 18 }}>
                        <div className="form-label" style={{ marginBottom: 10 }}>🎨 Template Color</div>
                        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                            {Object.entries(COLORS).map(([id, c]) => (
                                <div key={id} onClick={() => up('template', Number(id))} style={{
                                    width: 28, height: 28, borderRadius: '50%', background: c, cursor: 'pointer',
                                    border: d.template === Number(id) ? '2.5px solid #fff' : '2px solid transparent',
                                    outline: d.template === Number(id) ? `3px solid ${c}` : 'none', outlineOffset: 2, transition: 'all .2s'
                                }} />
                            ))}
                        </div>
                    </div>
                    <div className="divider" />
                    <div className="tabs-row">
                        {['Personal', 'Experience', 'Education', 'Skills'].map(t => (
                            <button key={t} className={`tab-btn ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>{t}</button>
                        ))}
                    </div>

                    {tab === 'Personal' && <>
                        {inp('Full Name', 'fullName', 'John Doe')}
                        {inp('Job Title', 'jobTitle', 'Software Engineer')}
                        <div className="form-row">
                            {[['Email', 'email', 'john@email.com'], ['Phone', 'phone', '+91 98765 43210']].map(([l, k, p]) => (
                                <div className="form-group" key={k}><label className="form-label">{l}</label>
                                    <input className="form-input" value={d[k]} placeholder={p} onChange={e => up(k, e.target.value)} /></div>
                            ))}
                        </div>
                        <div className="form-row">
                            {[['Location', 'location', 'Bengaluru, India'], ['Website', 'website', 'linkedin.com/in/you']].map(([l, k, p]) => (
                                <div className="form-group" key={k}><label className="form-label">{l}</label>
                                    <input className="form-input" value={d[k]} placeholder={p} onChange={e => up(k, e.target.value)} /></div>
                            ))}
                        </div>
                        {inp('Professional Summary', 'summary', 'Write about yourself...', true)}
                    </>}

                    {tab === 'Experience' && <>
                        {d.experience.map((e, i) => (
                            <div key={i} style={{ background: 'var(--glass)', border: '1px solid var(--border)', borderRadius: 12, padding: 16, marginBottom: 16 }}>
                                <div style={{ fontWeight: 700, fontSize: '.82rem', color: 'var(--primary)', marginBottom: 12 }}>Experience #{i + 1}</div>
                                {[['Job Title', 'role', 'Senior Engineer'], ['Company', 'company', 'Tech Corp'], ['Duration', 'duration', '2022 – Present']].map(([l, k, p]) => (
                                    <div className="form-group" key={k}><label className="form-label">{l}</label>
                                        <input className="form-input" value={e[k]} placeholder={p} onChange={ev => upExp(i, k, ev.target.value)} /></div>
                                ))}
                                <div className="form-group"><label className="form-label">Description</label>
                                    <textarea className="form-input" rows={3} value={e.desc} onChange={ev => upExp(i, 'desc', ev.target.value)} /></div>
                                {d.experience.length > 1 && <button className="btn btn-ghost btn-sm" style={{ marginTop: 4 }} onClick={() => up('experience', d.experience.filter((_, j) => j !== i))}>Remove</button>}
                            </div>
                        ))}
                        <button className="btn btn-outline btn-sm" style={{ width: '100%' }} onClick={() => up('experience', [...d.experience, { role: '', company: '', duration: '', desc: '' }])}>+ Add Experience</button>
                    </>}

                    {tab === 'Education' && <>
                        {d.education.map((e, i) => (
                            <div key={i} style={{ background: 'var(--glass)', border: '1px solid var(--border)', borderRadius: 12, padding: 16, marginBottom: 16 }}>
                                <div style={{ fontWeight: 700, fontSize: '.82rem', color: 'var(--primary)', marginBottom: 12 }}>Education #{i + 1}</div>
                                {[['Degree / Course', 'degree', 'B.Tech Computer Science'], ['Institution', 'school', 'IIT Bangalore'], ['Year', 'year', '2016 – 2020']].map(([l, k, p]) => (
                                    <div className="form-group" key={k}><label className="form-label">{l}</label>
                                        <input className="form-input" value={e[k]} placeholder={p} onChange={ev => upEdu(i, k, ev.target.value)} /></div>
                                ))}
                            </div>
                        ))}
                        <button className="btn btn-outline btn-sm" style={{ width: '100%' }} onClick={() => up('education', [...d.education, { degree: '', school: '', year: '' }])}>+ Add Education</button>
                    </>}

                    {tab === 'Skills' && <>
                        <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
                            <input className="form-input" value={skillInput} placeholder="e.g. React.js" onChange={e => setSkillInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && addSkill()} style={{ flex: 1 }} />
                            <button className="btn btn-primary btn-sm" onClick={addSkill}>Add</button>
                        </div>
                        <div className="chip-list" style={{ marginBottom: 24 }}>
                            {d.skills.map(s => (
                                <div className="chip-tag" key={s}>{s}<button className="chip-rm" onClick={() => rmSkill(s)}>✕</button></div>
                            ))}
                        </div>
                        <div className="form-label" style={{ marginBottom: 10 }}>🌍 Languages</div>
                        {d.languages.map((l, i) => (
                            <div style={{ display: 'flex', gap: 8, marginBottom: 8 }} key={i}>
                                <input className="form-input" value={l} placeholder="Language" onChange={e => { const a = [...d.languages]; a[i] = e.target.value; up('languages', a); }} />
                                {d.languages.length > 1 && <button className="btn btn-ghost btn-sm" onClick={() => up('languages', d.languages.filter((_, j) => j !== i))}>✕</button>}
                            </div>
                        ))}
                        <button className="btn btn-outline btn-sm" onClick={() => up('languages', [...d.languages, ''])}>+ Add Language</button>
                    </>}

                    <div className="divider" />
                    <button className="btn btn-primary" style={{ width: '100%', marginBottom: 10 }} onClick={save}>{saved ? '✅ Saved!' : '💾 Save Resume'}</button>
                    <button className="btn btn-ghost" style={{ width: '100%' }} onClick={() => window.print()}>📄 Download as PDF</button>
                </div>

                {/* Preview */}
                <div className="b-preview">
                    <div style={{ textAlign: 'center', marginBottom: 18 }}>
                        <span style={{ fontSize: '.8rem', color: 'var(--txt2)', background: 'var(--glass)', border: '1px solid var(--border)', padding: '5px 16px', borderRadius: 50 }}>👁 Live Preview</span>
                    </div>
                    <div style={{ transform: 'scale(.85)', transformOrigin: 'top center', marginBottom: -80 }}>
                        <ResumeDoc d={d} />
                    </div>
                </div>
            </div>
        </div>
    );
}
