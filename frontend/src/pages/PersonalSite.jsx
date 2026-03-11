import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function PersonalSite() {
    const [published, setPublished] = useState(false);
    const [customPath, setCustomPath] = useState('');
    const [theme, setTheme] = useState('#07091a');
    const [indexSearch, setIndexSearch] = useState(true);
    const [publishedUrl, setPublishedUrl] = useState('');

    const handlePublish = async () => {
        if (!customPath) return alert('Enter a custom path.');
        try {
            const res = await fetch('http://localhost:5000/api/sites/publish', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ customPath, theme, indexSearch })
            });
            const data = await res.json();
            if (data.success) {
                setPublishedUrl(data.url);
                setPublished(true);
            }
        } catch (err) {
            console.error(err);
            alert('Failed to publish');
        }
    };

    return (
        <main style={{ minHeight: '100vh', paddingTop: '100px', paddingBottom: '60px' }}>
            <div className="container" style={{ maxWidth: '900px' }}>
                <div className="section-center" style={{ marginBottom: '40px' }}>
                    <span className="section-tag" style={{ background: 'rgba(245,158,11,.15)', borderColor: 'rgba(245,158,11,.3)', color: 'var(--amber)' }}>Go Live</span>
                    <h1 className="section-title">Personal <span className="gradient-text">Resume Site</span></h1>
                    <p className="section-sub">Publish your resume online instantly and share it via a custom, professional URL.</p>
                </div>

                <div className="glass grid-2" style={{ padding: '30px' }}>
                    <div>
                        <h3 style={{ marginBottom: '20px', fontSize: '1.2rem' }}>URL Settings</h3>
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: 'var(--txt2)' }}>Custom Path</label>
                            <div style={{ display: 'flex', background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: '8px', overflow: 'hidden' }}>
                                <span style={{ padding: '12px', background: 'var(--glass-b)', color: 'var(--txt3)', borderRight: '1px solid var(--border)' }}>resumeforge.com/</span>
                                <input type="text" value={customPath} onChange={e => setCustomPath(e.target.value)} placeholder="your-name" style={{ flex: 1, background: 'transparent', border: 'none', padding: '12px', color: 'var(--txt)', outline: 'none' }} />
                            </div>
                        </div>

                        <div style={{ marginBottom: '20px' }}>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: 'var(--txt2)' }}>Select Theme</label>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                {['#07091a', '#ffffff', '#1f2937'].map(color => (
                                    <div key={color} onClick={() => setTheme(color)} style={{ width: 40, height: 40, borderRadius: '8px', background: color, border: theme === color ? '2px solid var(--primary)' : '2px solid var(--border)', cursor: 'pointer' }} />
                                ))}
                            </div>
                        </div>

                        <div style={{ marginBottom: '30px' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                                <input type="checkbox" checked={indexSearch} onChange={e => setIndexSearch(e.target.checked)} />
                                <span style={{ color: 'var(--txt2)' }}>Index in Search Engines</span>
                            </label>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', marginTop: '10px' }}>
                                <input type="checkbox" defaultChecked />
                                <span style={{ color: 'var(--txt2)' }}>Show 'Download PDF' Button</span>
                            </label>
                        </div>

                        <button onClick={handlePublish} className="btn btn-primary btn-lg" style={{ width: '100%', background: 'linear-gradient(135deg, var(--amber), var(--pink))', boxShadow: '0 4px 20px rgba(245,158,11,.4)' }}>
                            {published ? '✅ Site Published' : '🌐 Publish Site Now'}
                        </button>
                        
                        {published && (
                            <div style={{ marginTop: '20px', padding: '15px', background: 'rgba(16,185,129,.1)', border: '1px solid rgba(16,185,129,.3)', borderRadius: '8px', color: 'var(--green)' }}>
                                Your professional site is live! Share your URL to attract recruiters.
                            </div>
                        )}
                    </div>

                    <div style={{ background: '#07091a', border: '5px solid #222', borderRadius: '24px', position: 'relative', overflow: 'hidden', padding: '20px' }}>
                        <div style={{ width: '100px', height: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '5px', margin: '0 auto 20px' }}></div>
                        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--cyan))', margin: '0 auto 15px' }}></div>
                        <div style={{ width: '70%', height: '15px', background: 'rgba(255,255,255,0.1)', borderRadius: '8px', margin: '0 auto 10px' }}></div>
                        <div style={{ width: '50%', height: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '5px', margin: '0 auto 30px' }}></div>
                        
                        <div style={{ width: '90%', height: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '5px', margin: '0 auto 10px' }}></div>
                        <div style={{ width: '90%', height: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '5px', margin: '0 auto 10px' }}></div>
                        <div style={{ width: '60%', height: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '5px', margin: '0 auto' }}></div>
                    </div>
                </div>

                <div style={{ textAlign: 'center', marginTop: '40px' }}>
                    <Link to="/" className="btn btn-ghost">← Back to Home</Link>
                </div>
            </div>
        </main>
    );
}
