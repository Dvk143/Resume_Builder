import { Link } from 'react-router-dom';

export default function NotFound() {
    return (
        <main className="section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="container" style={{ textAlign: 'center' }}>
                <h1 className="hero-title">
                    <span className="gradient-text">404</span>
                </h1>
                <p className="hero-desc" style={{ margin: '0 auto 30px' }}>
                    Oops! The page you are looking for does not exist or has been moved.
                </p>
                <Link to="/" className="btn btn-primary btn-lg">Return Home</Link>
            </div>
        </main>
    );
}
