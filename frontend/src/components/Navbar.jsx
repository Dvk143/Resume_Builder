import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const NAV_LINKS = [
    { label: 'Home', to: '/' },
    { label: 'Templates', to: '/templates' },
    { label: 'Builder', to: '/builder' },
    { label: 'Dashboard', to: '/dashboard' },
];

const FEATURES_LINKS = [
    { label: 'ATS Checker', to: '/ats-checker' },
    { label: 'AI Enhancer', to: '/ai-enhancer' },
    { label: 'Cover Letter', to: '/cover-letter' },
    { label: 'Personal Site', to: '/personal-site' },
    { label: 'Tracking', to: '/resume-tracking' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 24);
        window.addEventListener('scroll', fn);
        return () => window.removeEventListener('scroll', fn);
    }, []);

    useEffect(() => {
        setMobileOpen(false);
        setDropdownOpen(false);
    }, [location]);

    return (
        <>
            <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
                <Link to="/" className="nav-logo">
                    <div className="logo-icon">📄</div>
                    ResumeForge
                </Link>

                <ul className="nav-links">
                    {NAV_LINKS.map(l => (
                        <li key={l.to}>
                            <Link to={l.to} className={location.pathname === l.to ? 'active' : ''}>{l.label}</Link>
                        </li>
                    ))}
                    <li 
                        className="dropdown" 
                        onMouseEnter={() => setDropdownOpen(true)}
                        onMouseLeave={() => setDropdownOpen(false)}
                    >
                        <span className={`dropdown-trigger ${dropdownOpen ? 'active' : ''}`}>AI Tools ▾</span>
                        {dropdownOpen && (
                            <ul className="dropdown-menu">
                                {FEATURES_LINKS.map(f => (
                                    <li key={f.to}>
                                        <Link to={f.to} className={location.pathname === f.to ? 'active' : ''}>{f.label}</Link>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </li>
                </ul>

                <div className="nav-actions">
                    <Link to="/login" className="btn btn-ghost btn-sm" style={{ padding: '8px 18px' }}>Log In</Link>
                    <Link to="/signup" className="btn btn-primary btn-sm">Get Started Free</Link>
                    <div className="hamburger" onClick={() => setMobileOpen(o => !o)}>
                        <span style={{ transform: mobileOpen ? 'rotate(45deg) translate(5px,5px)' : '' }} />
                        <span style={{ opacity: mobileOpen ? 0 : 1 }} />
                        <span style={{ transform: mobileOpen ? 'rotate(-45deg) translate(5px,-5px)' : '' }} />
                    </div>
                </div>
            </nav>

            <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
                {NAV_LINKS.map(l => <Link key={l.to} to={l.to}>{l.label}</Link>)}
                <div className="mobile-divider" />
                <span className="mobile-section-tag">AI Features</span>
                {FEATURES_LINKS.map(f => <Link key={f.to} to={f.to}>{f.label}</Link>)}
                <div className="mobile-divider" />
                <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
                    <Link to="/login" className="btn btn-ghost btn-sm" style={{ flex: 1, justifyContent: 'center' }}>Log In</Link>
                    <Link to="/signup" className="btn btn-primary btn-sm" style={{ flex: 1, justifyContent: 'center' }}>Sign Up</Link>
                </div>
            </div>
        </>
    );
}
