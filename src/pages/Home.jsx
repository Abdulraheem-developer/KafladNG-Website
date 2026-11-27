import { Link } from 'react-router-dom';
import { Shield, Award, MapPin, Building2, Quote } from 'lucide-react';
import { S, SD, WH } from '../data.js';
import { Rv, Eye, SH, Cta, Arrow, st } from '../ui.jsx';
import { SERVICE_ICONS, WHY_ICONS } from './icons.js';

const STATS = [['5 Core Service Areas', Shield], ['Registered with CAC', Award], ['Agege, Lagos', MapPin], ['Trusted by Leading Institutions', Building2]];

export default function Home() {
  return (
    <>
      <section className="dk hero big" style={{ background: 'linear-gradient(to right,#0D2B1Ef2,#0D2B1Ecc,#0D2B1E66),url(/images/hero-boardroom.jpg) center/cover' }}>
        <Rv className="w" show style={st('position:relative;z-index:1')}>
          <Eye>Risk & Compliance Advisory</Eye>
          <h1 style={st('font-size:clamp(38px,6.5vw,72px);line-height:1.1')}>Trusted Risk & <em>Compliance</em> Solutions for the Modern Enterprise</h1>
          <p>Advisory • Assurance • Excellence — Partnering with Nigeria’s leading institutions to navigate regulatory complexity and build resilient enterprises.</p>
          <div style={st('display:flex;gap:16px;flex-wrap:wrap;margin-top:40px')}>
            <Link className="btn gold" to="/services">Our Services <Arrow /></Link>
            <Link className="btn lt" to="/contact">Get In Touch</Link>
          </div>
        </Rv>
      </section>

      <div className="w">
        <Rv className="st">
          {STATS.map(([t, Icon]) => <div key={t}><Icon size={20} />{t}</div>)}
        </Rv>
      </div>

      <section className="sp">
        <div className="w g2">
          <Rv className="fr">
            <div className="ph" style={{ padding: 0 }}>
              <img src="/images/who-we-are.jpg" alt="Kaflad team in consultation" style={st('position:absolute;inset:0;width:100%;height:100%;object-fit:cover')} />
              <span style={st("position:absolute;bottom:24px;right:24px;background:var(--pr);padding:12px 24px;font:600 24px 'Cormorant Garamond',serif")}>Est. 2025</span>
            </div>
          </Rv>
          <Rv>
            <Eye>Who We Are</Eye>
            <h2>A Premier Risk & Compliance Consultancy</h2>
            <p className="mf" style={{ margin: '24px 0 14px' }}>Kaflad Nigeria Limited is a leading risk management and compliance consultancy headquartered in Agege, Lagos. Incorporated under the Companies and Allied Matters Act 2020, we provide bespoke advisory services to corporations, insurance companies, and regulated institutions across Nigeria.</p>
            <p className="mf" style={{ marginBottom: 28 }}>Our team of seasoned professionals brings decades of combined experience in enterprise risk management, regulatory compliance, corporate governance, financial advisory, and internal controls. We partner with organizations to build resilient frameworks that protect stakeholder value and ensure regulatory alignment.</p>
            <Link to="/about" className="ll">Learn More About Us <Arrow /></Link>
          </Rv>
        </div>
      </section>

      <div style={st('max-width:1280px;margin:auto;height:2px;background:linear-gradient(90deg,var(--pr),var(--gd),var(--pr))')} />
      <section className="sp mu">
        <div className="w">
          <SH label="What We Do" title="Our Core Service Areas" desc="Five integrated pillars of advisory excellence designed to fortify your institution against risk and regulatory exposure." />
          <div className="gr g3">
            {S.map((s, i) => {
              const Icon = SERVICE_ICONS[i];
              return (
                <Rv as={Link} key={s.k} to={`/services/${s.k}`} className="cd sc" delay={(i % 3) * 80}>
                  <div className="it"><Icon size={24} /></div>
                  <h3>{s.t}</h3>
                  <p>{SD[i]}</p>
                  <div className="lm">Learn More <Arrow /></div>
                </Rv>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sp">
        <div className="w">
          <SH label="Our Differentiators" title="Why Choose Kaflad?" desc="What sets us apart in Nigeria’s risk management and compliance advisory landscape." />
          <div className="gr g2" style={{ gap: 24 }}>
            {WH.map(([t, d], i) => {
              const Icon = WHY_ICONS[i];
              return (
                <Rv key={t} delay={(i % 2) * 80} style={st('display:flex;gap:24px;padding:24px')}>
                  <div className="wi"><Icon size={24} /></div>
                  <div>
                    <h3 style={st('font-weight:600;font-size:22px')}>{t}</h3>
                    <p className="mf" style={st('font-size:14px;margin-top:8px')}>{d}</p>
                  </div>
                </Rv>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sp mu c">
        <Rv className="w">
          <div style={{ color: '#CAA33F66', marginBottom: 32 }}><Quote size={40} /></div>
          <p className="q">“The measure of an institution’s strength is not the absence of risk, but the quality of its response to it.”</p>
          <p style={{ marginTop: 28, fontWeight: 500 }}>Sanni Oladimeji</p>
          <p className="mf" style={{ fontSize: 14 }}>Managing Director/CEO, Kaflad Nigeria Limited</p>
          <div style={{ marginTop: 36 }}>{['NAICOM', 'CBN', 'SEC', 'CAC', 'FIRS'].map((x) => <span key={x} className="pill">{x}</span>)}</div>
          <p className="mf" style={{ fontSize: 12, marginTop: 16 }}>Aligned with Nigeria’s key regulatory frameworks</p>
        </Rv>
      </section>

      <Cta title="Ready to Strengthen Your Risk Posture?" sub="Let’s Talk." />
    </>
  );
}
