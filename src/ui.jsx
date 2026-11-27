import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

// Turns a CSS string ("margin:0;font:600 14px Inter") into a React style object.
export const st = (str) =>
  Object.fromEntries(
    str.split(';').filter(Boolean).map((d) => {
      const i = d.indexOf(':');
      const k = d.slice(0, i).trim();
      return [k.startsWith('--') ? k : k.replace(/-([a-z])/g, (_, c) => c.toUpperCase()), d.slice(i + 1).trim()];
    })
  );

export const nn = (i) => String(i + 1).padStart(2, '0');

// Scroll reveal: fades/slides up once when first 10% visible (700ms ease-out, 32px).
export function Rv({ as: Tag = 'div', className = '', delay = 0, show = false, style, children, ...rest }) {
  const ref = useRef(null);
  const [on, setOn] = useState(show);
  useEffect(() => {
    const el = ref.current;
    if (!el || on) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [on]);
  return (
    <Tag ref={ref} className={`${className} rv${on ? ' in' : ''}`} style={{ transitionDelay: delay ? `${delay}ms` : undefined, ...style }} {...rest}>
      {children}
    </Tag>
  );
}

export const Arrow = () => <ArrowRight className="ar" strokeWidth={2} />;

export const Eye = ({ children }) => (
  <div className="eye"><i /><span>{children}</span></div>
);

export function SH({ label, title, desc, left }) {
  return (
    <Rv className={left ? '' : 'c'} style={st(`max-width:760px;${left ? '' : 'margin:0 auto 56px'}`)}>
      <span className="lb">{label}</span>
      <h2 style={{ marginTop: 12 }}>{title}</h2>
      {desc && <p className="mf" style={st('margin-top:14px;font-size:17px')}>{desc}</p>}
      <div className="ln" />
    </Rv>
  );
}

export function Hero({ eyebrow, title, text, image }) {
  return (
    <section
      className={`dk hero${image ? ' nw' : ''}`}
      style={image ? { background: `linear-gradient(#0D2B1Ee6,#0D2B1Ee6),url(${image}) center/cover` } : undefined}
    >
      <Rv className="w" show style={st('position:relative;z-index:1')}>
        <Eye>{eyebrow}</Eye>
        <h1>{title}</h1>
        <p>{text}</p>
      </Rv>
    </section>
  );
}

export function Cta({ title, sub }) {
  return (
    <section className="dk cta c">
      <Rv className="w" style={st('position:relative;z-index:1')}>
        <h2>{title}</h2>
        <p className="gs">{sub}</p>
        <Link className="btn gold" to="/contact">Get In Touch <Arrow /></Link>
      </Rv>
    </section>
  );
}
