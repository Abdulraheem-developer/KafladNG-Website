import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';
import { I } from '../data.js';
import { Rv, SH, Hero, Cta, Arrow, st } from '../ui.jsx';
import { SECTOR_ICONS } from './icons.js';

export default function Industries() {
  const [main, ...others] = I;
  return (
    <>
      <Hero eyebrow="Industries We Serve" title={<>Sector-Specific <em>Expertise</em></>} text="Deep regulatory knowledge across Nigeria’s most critical industries, with a primary focus on the insurance sector." image="/images/industries-hero.jpg" />
      <section className="sp">
        <div className="w">
          <Rv className="g2" style={st('background:var(--pr);color:#FAF8F5;padding:48px;margin-bottom:64px;position:relative')}>
            <span style={st("position:absolute;top:0;right:0;opacity:.05;font:700 10rem/1 'Cormorant Garamond',serif;pointer-events:none")}>01</span>
            <div style={{ position: 'relative' }}>
              <div style={st('display:flex;align-items:center;gap:12px;margin-bottom:16px;color:var(--gd)')}>
                <Shield size={32} />
                <span style={st('background:var(--gd);color:#121212;padding:4px 12px;font-size:12px;font-weight:600;letter-spacing:.1em;text-transform:uppercase')}>Primary Focus</span>
              </div>
              <h2 style={st('color:#FAF8F5;margin:0 0 16px;font-size:clamp(30px,3vw,36px)')}>{main[0]}</h2>
              <p style={{ opacity: 0.75 }}>{main[1]}</p>
            </div>
            <div>
              <h4 style={st('font:600 13px Inter;letter-spacing:.1em;text-transform:uppercase;color:var(--gd);margin-bottom:14px')}>How We Help</h4>
              {main[2].map((x) => <div key={x} className="dt">{x}</div>)}
              <Link className="btn gold" to="/contact" style={{ marginTop: 32, padding: '12px 24px' }}>Discuss Your Needs <Arrow /></Link>
            </div>
          </Rv>

          <SH label="Also Serving" title="Other Key Sectors" />
          <div className="gr g2" style={{ gap: 24 }}>
            {others.map(([t, d, pts], i) => {
              const Icon = SECTOR_ICONS[i];
              return (
                <Rv key={t} className="cd" delay={(i % 2) * 80} style={{ height: '100%' }}>
                  <div style={st('display:flex;align-items:center;gap:12px;margin-bottom:16px;color:var(--gd)')}>
                    <Icon size={24} /><h3 style={st('margin:0;color:var(--fg)')}>{t}</h3>
                  </div>
                  <p style={{ marginBottom: 24 }}>{d}</p>
                  {pts.map((y) => <div key={y} className="d4">{y}</div>)}
                </Rv>
              );
            })}
          </div>
        </div>
      </section>
      <Cta title="Operating in a Regulated Industry?" sub="We Speak Your Regulator’s Language." />
    </>
  );
}
