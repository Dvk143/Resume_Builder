import { Link } from 'react-router-dom';

export default function Signup() {
    return (
        <main className="section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="container" style={{ maxWidth: '400px' }}>
                <div className="glass" style={{ padding: '40px 30px', textAlign: 'center' }}>
                    <h2 className="section-title" style={{ fontSize: '2rem', marginBottom: '10px' }}>Create Account</h2>
                    <p className="section-sub" style={{ fontSize: '0.9rem', marginBottom: '30px' }}>Join 2M+ professionals today</p>
                    <form style={{ display: 'flex', flexDirection: 'column', gap: '15px', textAlign: 'left' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.85rem', color: 'var(--txt2)' }}>Full Name</label>
                            <input type="text" placeholder="John Doe" style={{ width: '100%', padding: '12px 15px', borderRadius: '10px', background: 'var(--bg2)', border: '1px solid var(--border)', color: 'var(--txt)', outline: 'none' }} />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.85rem', color: 'var(--txt2)' }}>Email</label>
                            <input type="email" placeholder="you@example.com" autoComplete="off" style={{ width: '100%', padding: '12px 15px', borderRadius: '10px', background: 'var(--bg2)', border: '1px solid var(--border)', color: 'var(--txt)', outline: 'none' }} />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.85rem', color: 'var(--txt2)' }}>Password</label>
                            <input type="password" placeholder="••••••••" style={{ width: '100%', padding: '12px 15px', borderRadius: '10px', background: 'var(--bg2)', border: '1px solid var(--border)', color: 'var(--txt)', outline: 'none' }} />
                        </div>
                        <button type="button" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '10px' }}>Sign Up</button>
                    </form>
                    <div style={{ marginTop: '25px', fontSize: '0.85rem', color: 'var(--txt2)' }}>
                        Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: '600' }}>Log in</Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
