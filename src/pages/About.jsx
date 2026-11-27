import { Target, Eye as EyeIcon } from 'lucide-react';
import { VAL, AP } from '../data.js';
import { Rv, Eye, SH, Hero, Cta, st, nn } from '../ui.jsx';
import { VALUE_ICONS } from './icons.js';

const rule = st('max-width:1280px;margin:auto;height:2px;background:linear-gradient(90deg,var(--pr),var(--gd),var(--pr))');
const head = st('display:flex;align-items:center;gap:12px;margin-bottom:16px;color:var(--gd)');

export default function About() {
  return (
    <>
      <Hero eyebrow="About Us" title={<>Building Trust Through <em>Expertise</em></>} text="A premier consultancy dedicated to strengthening the risk and compliance posture of Nigeria’s institutions." image="/images/about-hero.jpg" />

      <section className="sp">
        <div className="w g2">
          <div>
            <SH left label="Our Story" title="Founded on a Mission of Assurance" />
            <p className="mf" style={{ marginBottom: 14 }}>Kaflad Nigeria Limited was incorporated on October 4, 2025 under the Companies and Allied Matters Act 2020 (RC No: 8894794). Headquartered in Agege, Lagos — we were established to address a critical gap in the market: the need for specialized, high-quality risk management and compliance advisory services.</p>
            <p className="mf" style={{ marginBottom: 14 }}>Our founders recognized that as Nigeria’s regulatory landscape becomes increasingly complex, organizations need a trusted partner who understands both the letter and spirit of the law. Kaflad was built to be that partner — combining deep technical expertise with practical, implementation-ready solutions.</p>
            <p className="mf">Today, we serve a growing portfolio of clients across the insurance sector, banking, capital markets, and the public sector, helping them build frameworks that protect value, ensure compliance, and drive sustainable growth.</p>
          </div>
          <Rv>
            <div style={st('background:var(--pr);color:#FAF8F5;padding:32px;margin-bottom:32px')}>
              <div style={head}><Target size={24} /><h3 style={st('font-weight:600;font-size:20px;color:#FAF8F5')}>Our Mission</h3></div>
              <p style={{ opacity: 0.8 }}>To provide world-class risk management, compliance, and governance advisory services that empower Nigerian institutions to operate with confidence, integrity, and regulatory excellence.</p>
            </div>
            <div style={st('border:2px solid #CAA33F4d;padding:32px')}>
              <div style={head}><EyeIcon size={24} /><h3 style={st('font-weight:600;font-size:20px;color:var(--fg)')}>Our Vision</h3></div>
              <p className="mf">To be Nigeria’s most trusted and respected risk management and compliance consultancy, recognized for our expertise, integrity, and transformative impact on institutional resilience.</p>
            </div>
          </Rv>
        </div>
      </section>

      <div style={rule} />
      <section className="sp mu">
        <div className="w">
          <SH label="Our Foundation" title="Core Values" desc="The principles that guide every engagement and define our professional character." />
          <div className="gr g4">
            {VAL.map(([t, d], i) => {
              const Icon = VALUE_ICONS[i];
              return (
                <Rv key={t} className="cd c" delay={(i % 4) * 80}>
                  <div className="wi" style={{ margin: '0 auto 24px' }}><Icon size={24} /></div>
                  <h3 style={{ fontSize: 18, marginTop: 0 }}>{t}</h3>
                  <p>{d}</p>
                </Rv>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sp">
        <div className="w g2" style={{ alignItems: 'center' }}>
          <Rv className="fr r">
            <img src="/images/ceo-sanni-oladimeji.jpg" alt="Sanni Oladimeji, Managing Director/CEO" style={st('position:relative;z-index:1;display:block;width:100%;height:512px;object-fit:contain;object-position:center;background:var(--mu)')} />
          </Rv>
          <Rv>
            <Eye>Leadership</Eye>
            <h2 style={{ fontSize: 'clamp(30px,3.5vw,36px)' }}>Sanni Oladimeji</h2>
            <p style={st('color:var(--gd);font-weight:500;font-size:14px;margin:6px 0 24px')}>Managing Director / CEO</p>
            <p className="mf" style={{ marginBottom: 14 }}>A seasoned risk management and compliance professional with extensive experience in the Nigerian financial services sector. Mr. Oladimeji has spent his career building and strengthening the risk management frameworks of leading Nigerian institutions.</p>
            <p className="mf" style={{ marginBottom: 28 }}>His deep understanding of Nigeria’s regulatory landscape — particularly the insurance sector under NAICOM — combined with his practical approach to implementation, has positioned Kaflad as a trusted advisory partner for organizations seeking to elevate their governance and compliance standards.</p>
            <div style={st('border-top:1px solid var(--bd);padding-top:20px')}>
              <p style={st("font:italic 26px 'Cormorant Garamond',serif;color:var(--gd)")}>Sanni Oladimeji</p>
              <p className="mf" style={{ fontSize: 12 }}>MD/CEO, Kaflad Nigeria Limited</p>
            </div>
          </Rv>
        </div>
      </section>

      <section className="mu c" style={{ padding: '64px 0' }}>
        <Rv className="w" style={st('display:flex;flex-wrap:wrap;justify-content:center;gap:48px')}>
          {[['RC Number', '8894794'], ['Date of Incorporation', 'October 4, 2025'], ['Governing Act', 'CAMA 2020']].flatMap(([l, v], i) => [
            i > 0 && <i key={`v${i}`} className="vr" />,
            <div key={l}>
              <p className="mf" style={st('font-size:12px;letter-spacing:.15em;text-transform:uppercase')}>{l}</p>
              <p style={st("font:600 26px 'Cormorant Garamond',serif;color:var(--pr)")}>{v}</p>
            </div>,
          ])}
        </Rv>
      </section>

      <section className="sp">
        <div className="w">
          <SH label="Methodology" title="Our Approach" desc="Every engagement follows a proven methodology built on four foundational pillars." />
          <div className="gr g4">
            {AP.map(([t, d], i) => (
              <Rv key={t} className="cd" delay={(i % 4) * 80}>
                <span className="no">{nn(i)}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </Rv>
            ))}
          </div>
        </div>
      </section>

      <Cta title="Partner With Nigeria’s Leading Consultancy" sub="Let’s Build Resilience Together." />
    </>
  );
}
