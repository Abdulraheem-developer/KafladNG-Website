import { Link, useLocation } from 'react-router-dom';
import { Home } from 'lucide-react';
import { st } from '../ui.jsx';

export default function NotFound() {
  const { pathname } = useLocation();
  return (
    <div style={st('min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center')}>
      <div style={{ maxWidth: 448, width: '100%' }}>
        <h1 style={st('font-size:72px;line-height:1;font-weight:300;color:var(--mf);opacity:.3')}>404</h1>
        <div style={st('width:64px;height:2px;background:var(--gd);margin:8px auto 24px')} />
        <h2 style={st('font-size:24px;font-weight:500;color:var(--pr);margin-bottom:12px')}>Page Not Found</h2>
        <p className="mf">The page "<b style={st('font-weight:500;color:var(--fg)')}>{pathname.replace(/^\//, '')}</b>" could not be found.</p>
        <Link className="btn" to="/" style={st('margin-top:24px;padding:12px 24px;display:inline-flex;align-items:center;gap:8px')}><Home size={16} />Go Home</Link>
      </div>
    </div>
  );
}
