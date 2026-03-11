import { Link } from 'react-router-dom';

export default function ResumeTracking() {
    return (
        <main style={{ minHeight: '100vh', paddingTop: '100px', paddingBottom: '60px' }}>
            <div className="container" style={{ maxWidth: '900px' }}>
                <div className="section-center" style={{ marginBottom: '40px' }}>
                    <span className="section-tag" style={{ background: 'rgba(239,68,68,.15)', borderColor: 'rgba(239,68,68,.3)', color: '#ef4444' }}>Insights</span>
                    <h1 className="section-title">Resume <span className="gradient-text">Tracking</span></h1>
                    <p className="section-sub">Know exactly when employers view your resume or download your profile.</p>
                </div>

                {/* Dashboard Stats */}
                <div className="grid-4" style={{ marginBottom: '30px' }}>
                    {[
                        { label: 'Total Views', value: '142', gain: '+12%' },
                        { label: 'Downloads', value: '38', gain: '+5%' },
                        { label: 'Unique Visitors', value: '110', gain: '+15%' },
                        { label: 'Avg Time Spent', value: '2m 14s', gain: '~' },
                    ].map(stat => (
                        <div key={stat.label} className="glass" style={{ padding: '20px', borderRadius: '14px' }}>
                            <div style={{ color: 'var(--txt2)', fontSize: '0.85rem', marginBottom: '5px' }}>{stat.label}</div>
                            <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>{stat.value}</div>
                            <div style={{ color: 'var(--green)', fontSize: '0.75rem', marginTop: '5px' }}>{stat.gain} this week</div>
                        </div>
                    ))}
                </div>

                {/* Main Graph & List */}
                <div className="grid-2-1">
                    <div className="glass" style={{ padding: '25px', borderRadius: '16px' }}>
                        <h3 style={{ marginBottom: '20px', color: 'var(--txt2)' }}>Activity Overview</h3>
                        <div style={{ height: '240px', display: 'flex', alignItems: 'flex-end', gap: '20px', justifyContent: 'space-between', paddingBottom: '20px', borderBottom: '1px solid var(--border)' }}>
                            {/* Fake Graph Bars */}
                            {[20, 45, 30, 85, 60, 40, 75].map((h, i) => (
                                <div key={i} style={{ width: '40px', height: `${h}%`, background: 'linear-gradient(to top, var(--primary), var(--cyan))', borderRadius: '6px' }}></div>
                            ))}
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', color: 'var(--txt3)', fontSize: '0.8rem' }}>
                            <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                        </div>
                    </div>

                    <div className="glass" style={{ padding: '25px', borderRadius: '16px' }}>
                        <h3 style={{ marginBottom: '20px', color: 'var(--txt2)' }}>Recent Views</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            {[
                                { loc: 'Bangalore, IND', time: '10 mins ago', type: 'Viewed' },
                                { loc: 'San Francisco, USA', time: '1 hr ago', type: 'Downloaded PDF' },
                                { loc: 'Mumbai, IND', time: '3 hrs ago', type: 'Viewed' },
                                { loc: 'London, UK', time: 'Yesterday', type: 'Viewed' },
                            ].map((v, i) => (
                                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '10px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                    <div>
                                        <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{v.loc}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--txt2)' }}>{v.time}</div>
                                    </div>
                                    <div style={{ fontSize: '0.75rem', background: v.type.includes('Download') ? 'rgba(6,182,212,.15)' : 'rgba(139,92,246,.15)', color: v.type.includes('Download') ? 'var(--cyan)' : 'var(--primary)', padding: '4px 8px', borderRadius: '4px' }}>
                                        {v.type}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div style={{ textAlign: 'center', marginTop: '40px' }}>
                    <Link to="/" className="btn btn-ghost">← Back to Home</Link>
                </div>
            </div>
        </main>
    );
}
