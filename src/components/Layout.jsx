import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import Logo from './Logo.jsx';
import { N, S } from '../data.js';

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 20);
    f();
    window.addEventListener('scroll', f);
    return () => window.removeEventListener('scroll', f);
  }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  const cls = ({ isActive }) => (isActive ? 'on' : '');
  return (
    <>
      <div className="bar" />
      <header className={scrolled ? 's' : ''}>
        <div className="w">
          <div className="nv">
            <Link to="/" className="lg">
              <Logo />
              <span><b>KAFLAD NIGERIA LIMITED</b><small>Advisory • Assurance • Excellence</small></span>
            </Link>
            <nav className="lk">
              {N.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} className={cls}>{label}</NavLink>)}
              <Link className="btn" to="/contact" style={{ padding: '10px 20px' }}>Get In Touch</Link>
            </nav>
            <button className="hb" aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
          </div>
        </div>
        <nav id="m" className={open ? 'o' : ''}>
          {N.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
          <Link className="btn" to="/contact" style={{ textAlign: 'center' }}>Get In Touch</Link>
        </nav>
      </header>
    </>
  );
}

const gold = { flex: 'none', color: '#CAA33F' };

function Footer() {
  return (
    <footer>
      <div className="w">
        <div className="gr g4" style={{ gap: 48 }}>
          <div>
            <div className="lg"><Logo light /><span><b>KAFLAD NIGERIA LIMITED</b><small>Advisory • Assurance • Excellence</small></span></div>
            <p style={{ fontSize: 14, opacity: 0.7, marginTop: 14 }}>Providing trusted risk management, compliance, and governance solutions for Nigeria’s most regulated institutions.</p>
            <p style={{ fontSize: 12, opacity: 0.5, marginTop: 14 }}>RC No: 8894794</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              {[['/', 'Home'], ['/about', 'About Us'], ['/services', 'Our Services'], ['/industries', 'Industries'], ['/contact', 'Contact']].map(([to, l]) => (
                <li key={to}><Link to={to}>{l}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Our Services</h4>
            <ul>{S.map((s) => <li key={s.k}><Link to={`/services/${s.k}`}>{s.t}</Link></li>)}</ul>
          </div>
          <div>
            <h4>Contact Us</h4>
            <ul style={{ margin: 0 }}>
              <li style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}><MapPin size={16} style={{ ...gold, marginTop: 4 }} /><span>Block 63, Flat 2, Ijaiye Medium Housing Estate, Beside Agege Local Government Secretariat, Agege, Lagos, Nigeria</span></li>
              <li style={{ display: 'flex', gap: 12, alignItems: 'center' }}><Phone size={16} style={gold} /><span>+234 802 312 9191</span></li>
              <li style={{ display: 'flex', gap: 12, alignItems: 'center' }}><Mail size={16} style={gold} /><span>info@kafladng.com</span></li>
            </ul>
          </div>
        </div>
        <div className="fb">
          <span>© 2025 Kaflad Nigeria Limited. All Rights Reserved.</span>
          <span>Incorporated under the Companies and Allied Matters Act 2020 • RC No: 8894794</span>
        </div>
      </div>
      <div style={{ position: 'relative', height: 80, overflow: 'hidden' }}><p className="wm">RC 8894794 — EST. 2025</p></div>
    </footer>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <>
      <Header />
      <main><Outlet /></main>
      <Footer />
    </>
  );
}
