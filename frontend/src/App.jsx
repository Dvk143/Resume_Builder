import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Builder from './pages/Builder';
import Templates from './pages/Templates';
import Pricing from './pages/Pricing';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import NotFound from './pages/NotFound';
import AiEnhancer from './pages/AiEnhancer';
import ViewResume from './pages/ViewResume';
import AtsChecker from './pages/AtsChecker';
import CoverLetter from './pages/CoverLetter';
import PersonalSite from './pages/PersonalSite';
import ResumeTracking from './pages/ResumeTracking';
import './index.css';

function App() {
  return (
    <Router>
      <div className="mesh-bg" />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/builder" element={<Builder />} />
        <Route path="/templates" element={<Templates />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/r/:id" element={<ViewResume />} />
        <Route path="/ai-enhancer" element={<AiEnhancer />} />
        <Route path="/ats-checker" element={<AtsChecker />} />
        <Route path="/cover-letter" element={<CoverLetter />} />
        <Route path="/personal-site" element={<PersonalSite />} />
        <Route path="/resume-tracking" element={<ResumeTracking />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
