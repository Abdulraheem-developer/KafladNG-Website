import { Link, Navigate, useParams } from 'react-router-dom';
import { Star } from 'lucide-react';
import { S, BD } from '../data.js';
import { Rv, SH, Arrow, st, nn } from '../ui.jsx';
import { SERVICE_ICONS } from './icons.js';

export default function ServiceDetail() {
  const { slug } = useParams();
  const i = S.findIndex((x) => x.k === slug);
  if (i < 0) return <Navigate to="/services" replace />; // unknown service → Services page
  const s = S[i], prev = S[i - 1], next = S[i + 1], Icon = SERVICE_ICONS[i];
  return (
    <>
      <section className="dk hero">
        <Rv className="w" show style={st('position:relative;z-index:1')}>
          <p style={st('font-size:12px;opacity:.6;margin-bottom:28px')}><Link to="/services">Our Services</Link> / <span className="gd">{s.t}</span></p>
          <div style={st('display:flex;align-items:center;gap:16px;margin-bottom:24px')}>
            <div style={st('width:56px;height:56px;background:#CAA33F1a;border:1px solid #CAA33F4d;color:var(--gd);display:flex;align-items:center;justify-content:center')}><Icon size={28} /></div>
            <span className="lb">Service {nn(i)}</span>
          </div>
          <h1>{s.t}</h1>
          <p style={st("font:italic 24px 'Cormorant Garamond',serif;color:var(--gd);opacity:1;margin-top:14px")}>{s.g}</p>
          <p style={{ maxWidth: 576 }}>{s.d}</p>
          <Link className="btn gold" to="/contact" state={{ service: s.t }} style={{ marginTop: 40 }}>Request This Service <Arrow /></Link>
        </Rv>
      </section>

      <section className="sd">
        <div className="w g2" style={{ alignItems: 'start' }}>
          <Rv>
            <span className="lb">Our Approach</span>
            <h2 style={{ marginTop: 12 }}>How We Deliver Results</h2>
            <div className="ln" />
            <p className="mf">{s.l}</p>
            <p className="mf" style={st('font-style:italic;font-size:14px;border-left:2px solid #CAA33F66;padding-left:16px;margin-top:24px')}>{s.n}</p>
          </Rv>
          <Rv className="cd" style={{ background: 'color-mix(in srgb,var(--mu) 50%,transparent)' }}>
            <h3 style={st("font:300 26px 'Cormorant Garamond',serif;color:var(--pr);margin:0 0 18px")}>Key Deliverables</h3>
            {s.dl.map((x) => <div key={x} className="ck">{x}</div>)}
          </Rv>
        </div>
      </section>

      <section className="sd" style={{ background: '#0D2B1E08' }}>
        <div className="w">
          <SH label="Why It Matters" title="Client Benefits" />
          <div className="gr g2" style={{ gap: 24 }}>
            {s.b.map((b, j) => (
              <Rv key={b} className="cd nh" delay={(j % 2) * 80} style={{ height: '100%' }}>
                <div style={{ display: 'flex', gap: 16 }}>
                  <div style={st('flex:none;width:40px;height:40px;background:var(--pr);color:var(--gd);display:flex;align-items:center;justify-content:center;margin-top:2px')}><Star size={16} /></div>
                  <div>
                    <h3 style={st('margin:0 0 8px;font-size:18px;color:var(--pr)')}>{b}</h3>
                    <p>{BD[i][j]}</p>
                  </div>
                </div>
              </Rv>
            ))}
          </div>
        </div>
      </section>

      <section className="sd c" style={{ paddingTop: 80, paddingBottom: 80 }}>
        <Rv className="w" style={{ maxWidth: 800 }}>
          <span className="lb">Take the Next Step</span>
          <h2 style={{ margin: '12px 0' }}>Engage Kaflad for {s.t}</h2>
          <p className="mf">{s.n}</p>
          <Link className="btn" to="/contact" state={{ service: s.t }} style={{ marginTop: 32 }}>Request a Consultation <Arrow /></Link>
        </Rv>
      </section>

      <div className="w">
        <div className="bt">
          {prev ? <Link to={`/services/${prev.k}`}>← <small style={st('color:var(--gd);letter-spacing:.1em')}>PREVIOUS SERVICE</small><br />{prev.t}</Link> : <span />}
          <Link to="/services" className="lb">All Services</Link>
          {next ? <Link to={`/services/${next.k}`} style={{ textAlign: 'right' }}><small style={st('color:var(--gd);letter-spacing:.1em')}>NEXT SERVICE</small> →<br />{next.t}</Link> : <span />}
        </div>
      </div>
    </>
  );
}
