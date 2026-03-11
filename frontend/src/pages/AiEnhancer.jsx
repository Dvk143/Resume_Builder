import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function AiEnhancer() {
    const [text, setText] = useState('');
    const [enhanced, setEnhanced] = useState('');
    const [loading, setLoading] = useState(false);

    const handleEnhance = async () => {
        if (!text) return;
        setLoading(true);
        try {
            const res = await fetch('http://localhost:5000/api/ai/enhance', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text })
            });
            const data = await res.json();
            if (data.success) {
                setEnhanced(data.enhanced);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main style={{ minHeight: '100vh', paddingTop: '100px', paddingBottom: '60px' }}>
            <div className="container" style={{ maxWidth: '800px' }}>
                <div className="section-center" style={{ marginBottom: '40px' }}>
                    <span className="section-tag">AI Powered</span>
                    <h1 className="section-title">AI Content <span className="gradient-text">Enhancer</span></h1>
                    <p className="section-sub">Transform your bullet points into powerful, results-driven professional statements.</p>
                </div>

                <div className="glass" style={{ padding: '30px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '10px', fontWeight: 600, color: 'var(--txt2)' }}>Original Text</label>
                        <textarea 
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            placeholder="e.g. Worked on the backend database to make it faster."
                            style={{ width: '100%', height: '120px', background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: '12px', padding: '15px', color: 'var(--txt)', resize: 'vertical' }}
                        />
                    </div>
                    
                    <button onClick={handleEnhance} className="btn btn-primary btn-lg" disabled={loading} style={{ width: '100%' }}>
                        {loading ? '🤖 Enhancing...' : '✨ Enhance Content'}
                    </button>

                    {enhanced && (
                        <div style={{ marginTop: '20px' }}>
                            <label style={{ display: 'block', marginBottom: '10px', fontWeight: 600, color: 'var(--primary)' }}>AI Suggestion</label>
                            <div style={{ background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '12px', padding: '15px', minHeight: '100px', whiteSpace: 'pre-wrap' }}>
                                {enhanced}
                            </div>
                            <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                                <button className="btn btn-primary btn-sm" onClick={() => navigator.clipboard.writeText(enhanced)}>📋 Copy</button>
                                <button className="btn btn-ghost btn-sm" onClick={() => { setText(''); setEnhanced(''); }}>🔄 Try Another</button>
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
