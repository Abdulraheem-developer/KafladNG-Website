import { Link } from 'react-router-dom';
import { S } from '../data.js';
import { Rv, Hero, Cta, Arrow, st, nn } from '../ui.jsx';
import { SERVICE_ICONS } from './icons.js';

export default function Services() {
  return (
    <>
      <Hero eyebrow="Our Services" title={<>Five Pillars of <em>Advisory Excellence</em></>} text="Integrated risk management and compliance solutions designed for Nigeria’s most discerning institutions." />
      {S.map((s, i) => {
        const Icon = SERVICE_ICONS[i];
        const alt = i % 2 === 1;
        return (
          <section key={s.k} className={`sp sv ${alt ? 'mu' : ''}`}>
            <div className="w g2" style={{ alignItems: 'start' }}>
              <Rv className={alt ? 'o2' : ''}>
                <div style={st('display:flex;align-items:center;gap:16px;margin-bottom:24px')}>
                  <div style={st('width:56px;height:56px;background:var(--pr);color:var(--gd);display:flex;align-items:center;justify-content:center;flex:none')}><Icon size={28} /></div>
                  <div>
                    <span className="lb">Service {nn(i)}</span>
                    <h2 style={{ fontSize: 'clamp(24px,2.5vw,30px)' }}>{s.t}</h2>
                  </div>
                </div>
                <p className="mf" style={{ marginBottom: 28 }}>{s.d}</p>
                <h4 style={st('font:600 13px Inter;letter-spacing:.1em;text-transform:uppercase;margin-bottom:10px;color:var(--fg)')}>Key Deliverables</h4>
                {s.dl.map((x) => <div key={x} className="ck">{x}</div>)}
                <div style={st('display:flex;gap:16px;flex-wrap:wrap;margin-top:36px')}>
                  <Link className="btn" to={`/services/${s.k}`}>Learn More <Arrow /></Link>
                  <Link className="btn ol" to="/contact" state={{ service: s.t }}>Request This Service <Arrow /></Link>
                </div>
              </Rv>
              <Rv className={`fr ${alt ? '' : 'r'}`}>
                <div className="ph" style={st('flex-direction:column;font-size:72px;background:#0D2B1E0d;color:#CAA33F33;padding:48px;min-height:320px')}>
                  <span style={st('color:#0D2B1E1a;margin-bottom:24px;display:flex')}><Icon size={80} /></span>
                  <span style={{ lineHeight: 1 }}>{nn(i)}</span>
                  <h3 style={st('font-size:20px;font-weight:600;color:var(--pr);margin-top:16px')}>{s.t}</h3>
                </div>
              </Rv>
            </div>
          </section>
        );
      })}
      <Cta title="Need a Customized Solution?" sub="Every Institution is Unique. Let’s Design Yours." />
    </>
  );
}
