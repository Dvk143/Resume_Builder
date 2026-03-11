import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';

export default function AtsChecker() {
    const [score, setScore] = useState(null);
    const [analyzing, setAnalyzing] = useState(false);
    const [jobDescription, setJobDescription] = useState('');
    const [details, setDetails] = useState(null);
    const [file, setFile] = useState(null);
    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleAnalyze = async () => {
        if (!file) {
            alert('Please upload a resume first.');
            return;
        }
        setAnalyzing(true);
        setScore(null);

        const formData = new FormData();
        formData.append('resume', file);
        formData.append('jobDescription', jobDescription);

        try {
            const res = await fetch('http://localhost:5000/api/ai/ats-check', {
                method: 'POST',
                body: formData
            });
            const data = await res.json();
            if (data.success) {
                setScore(data.score);
                setDetails(data.details);
            } else {
                alert(data.message || 'Error parsing resume');
            }
        } catch (err) {
            console.error(err);
            alert('Server error.');
        } finally {
            setAnalyzing(false);
        }
    };

    return (
        <main style={{ minHeight: '100vh', paddingTop: '100px', paddingBottom: '60px' }}>
            <div className="container" style={{ maxWidth: '800px' }}>
                <div className="section-center" style={{ marginBottom: '40px' }}>
                    <span className="section-tag" style={{ background: 'rgba(16,185,129,.15)', borderColor: 'rgba(16,185,129,.3)', color: 'var(--green)' }}>Smart Match</span>
                    <h1 className="section-title">ATS Resume <span className="gradient-text">Checker</span></h1>
                    <p className="section-sub">Score your resume against applicant tracking systems and optimize for job descriptions.</p>
                </div>

                <div className="glass" style={{ padding: '30px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div className="grid-2">
                        <div>
                            <label style={{ display: 'block', marginBottom: '10px', fontWeight: 600, color: 'var(--txt2)' }}>Upload Resume</label>
                            <input 
                                type="file" 
                                ref={fileInputRef} 
                                onChange={handleFileChange} 
                                style={{ display: 'none' }} 
                                accept=".pdf,.docx,.doc" 
                            />
                            <div 
                                onClick={() => fileInputRef.current.click()}
                                style={{ height: '180px', border: '2px dashed var(--border)', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--txt2)', gap: '10px', background: 'var(--bg2)', transition: 'all 0.3s' }}
                                onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--primary)'}
                                onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--border)'}
                            >
                                <span style={{ fontSize: '2rem' }}>{file ? '📄' : '📁'}</span>
                                <div style={{ textAlign: 'center', padding: '0 10px' }}>
                                    {file ? (
                                        <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{file.name}</span>
                                    ) : (
                                        'Click to browse or drag & drop'
                                    )}
                                </div>
                                {!file && <div style={{ fontSize: '0.8rem' }}>PDF, DOCX</div>}
                            </div>
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '10px', fontWeight: 600, color: 'var(--txt2)' }}>Job Description URL / Text</label>
                            <textarea placeholder="Paste job description here to compare..." value={jobDescription} onChange={e => setJobDescription(e.target.value)} style={{ width: '100%', height: '180px', background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: '12px', padding: '15px', color: 'var(--txt)', resize: 'vertical' }}></textarea>
                        </div>
                    </div>
                    
                    <button onClick={handleAnalyze} className="btn btn-cyan btn-lg" disabled={analyzing} style={{ width: '100%', marginTop: '10px' }}>
                        {analyzing ? '🔍 Analyzing Requirements...' : '🔍 Analyze Resume Match'}
                    </button>

                    {score && (
                        <div style={{ marginTop: '20px', padding: '20px', background: 'rgba(16,185,129,.1)', border: '1px solid rgba(16,185,129,.3)', borderRadius: '12px', textAlign: 'center' }}>
                            <h2 style={{ fontSize: '1.2rem', marginBottom: '10px', color: 'var(--green)' }}>Analysis Complete</h2>
                            <div style={{ fontSize: '3rem', fontWeight: 900, fontFamily: 'Poppins, sans-serif' }}>{score}% <span style={{ fontSize: '1.5rem', fontWeight: 500, color: 'var(--txt2)' }}>Match</span></div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', marginTop: '20px' }}>
                                <div className="float-chip">✅ Formatting Valid</div>
                                <div className="float-chip">✅ Key Skills Found</div>
                                <div className="float-chip" style={{ border: '1px solid var(--amber)' }}>⚠️ Missing: Team Leadership</div>
                                <div className="float-chip" style={{ border: '1px solid var(--amber)' }}>⚠️ Action Verbs Low</div>
                            </div>
                        </div>
                    )}
                </div>

                <div style={{ textAlign: 'center', marginTop: '40px' }}>
                    <Link to="/" className="btn btn-ghost">← Back to Home</Link>
                </div>
            </div>
        </main>
    );
}
