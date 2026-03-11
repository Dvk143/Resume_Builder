import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
    const [resumes, setResumes] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchResumes = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/resumes');
            const data = await res.json();
            if (data.success) setResumes(data.resumes);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchResumes();
    }, []);

    const deleteResume = async (id) => {
        if (!confirm('Are you sure you want to delete this resume?')) return;
        try {
            await fetch(`http://localhost:5000/api/resume/${id}`, { method: 'DELETE' });
            fetchResumes();
        } catch (e) {
            alert('Delete failed');
        }
    };

    return (
        <main className="section" style={{ minHeight: '100vh', paddingTop: '120px' }}>
            <div className="container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                    <div>
                        <h1 className="section-title" style={{ fontSize: '2.5rem', marginBottom: '5px' }}>Dashboard</h1>
                        <p className="section-sub">Welcome back! Manage your professional resumes here.</p>
                    </div>
                    <Link to="/builder" className="btn btn-primary btn-lg">➕ Create New</Link>
                </div>
                
                {loading ? (
                    <div style={{ textAlign: 'center', padding: '100px' }}>
                        <div className="loader"></div>
                        <p style={{ color: 'var(--txt2)', marginTop: '20px' }}>Loading your resumes...</p>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '25px' }}>
                        {resumes.map(r => (
                            <div className="glass" key={r.id} style={{ padding: '25px', borderRadius: 'var(--radius)', position: 'relative' }}>
                                <div style={{ position: 'absolute', top: '15px', right: '15px', background: 'rgba(16, 185, 129, 0.15)', color: 'var(--green)', padding: '4px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold' }}>Active</div>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>{r.resumeName || r.fullName || 'Untitled Resume'}</h3>
                                <p style={{ fontSize: '0.85rem', color: 'var(--txt2)', marginBottom: '20px' }}>
                                    Modified: {new Date(r.updatedAt || r.createdAt).toLocaleDateString()}
                                </p>
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    <Link to={`/builder?id=${r.id}`} className="btn btn-primary btn-sm" style={{ flex: 1 }}>Edit</Link>
                                    <button onClick={() => deleteResume(r.id)} className="btn btn-ghost btn-sm" style={{ border: '1px solid rgba(239, 68, 68, 0.2)', color: 'var(--red)' }}>Delete</button>
                                </div>
                            </div>
                        ))}
                        
                        {/* Create New Card */}
                        <Link to="/builder" className="glass" style={{ padding: '25px', borderRadius: 'var(--radius)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderStyle: 'dashed', borderColor: 'var(--border-h)', minHeight: '200px', cursor: 'pointer', transition: 'all 0.3s' }}>
                            <div style={{ fontSize: '2.5rem', marginBottom: '10px', color: 'var(--primary)' }}>+</div>
                            <div style={{ fontWeight: '600' }}>Create New Resume</div>
                        </Link>
                    </div>
                )}
            </div>
        </main>
    );
}
