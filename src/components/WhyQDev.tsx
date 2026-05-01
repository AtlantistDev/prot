import { useState, useEffect, useRef, useCallback } from 'react';

const features = [
  { num:'01', title:'On-Time Delivery', desc:'We don\'t miss deadlines. 95% on-time rate, tracked per milestone.', animType:'progress' },
  { num:'02', title:'Full-Stack Capability', desc:'From DB to deploy — React, Node, Solidity, Python, Discord.js.', animType:'stack' },
  { num:'03', title:'Post-Launch Support', desc:'Every project ships with 30-day post-launch guarantee.', animType:'calendar' },
  { num:'04', title:'Transparent Process', desc:'Weekly standups, staging previews, always-open Discord channel.', animType:'chat' },
];

const stats = [
  { num: 98, suffix: '%', label: 'Client Satisfaction' },
  { num: 50, suffix: '+', label: 'Projects Shipped' },
  { num: 30, suffix: '+', label: 'Discord Bots Live' },
  { num: 15, suffix: '+', label: 'dApps Deployed' },
];

export default function WhyQDev() {
  const [active, setActive] = useState(0);
  const [counters, setCounters] = useState(stats.map(() => 0));
  const statsRef = useRef<HTMLDivElement>(null);
  const animated = useRef(false);

  const animateCounters = useCallback(() => {
    if (animated.current) return;
    animated.current = true;
    const dur = 2000, start = Date.now();
    const step = () => {
      const p = Math.min((Date.now() - start) / dur, 1);
      const e = 1 - Math.pow(1 - p, 3);
      setCounters(stats.map(s => Math.floor(e * s.num)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { animateCounters(); obs.disconnect(); }
    }, { threshold: 0.3 });
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, [animateCounters]);

  return (
    <section id="about" className="section-gap" style={{ background: 'var(--base)' }}>
      <div className="container-main">
        {/* Stats Strip */}
        <div ref={statsRef} className="glass-card reveal" style={{ padding: '40px 32px', marginBottom: 80, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, textAlign: 'center' }}>
          {stats.map((s, i) => (
            <div key={i} style={{ borderRight: i < 3 ? '1px solid var(--border)' : 'none', padding: '0 16px' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(36px,5vw,72px)', color: '#2B7FFF', lineHeight: 1, animation: 'countup-glow 3s ease infinite' }}>
                {counters[i]}{s.suffix}
              </div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--text-2)', marginTop: 8 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div className="reveal" style={{ marginBottom: 80 }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(32px,4.5vw,56px)', color: 'var(--deep)', lineHeight: 1.1, letterSpacing: '-0.03em' }}>
            Built Different.{' '}
            <span style={{ position: 'relative', display: 'inline-block' }}>
              Delivered On Time.
              <span style={{ position: 'absolute', bottom: -4, left: 0, right: 0, height: 3, background: '#00C2FF', borderRadius: 999 }} />
            </span>
          </h2>
        </div>

        {/* Feature Spotlight */}
        <div className="reveal">
          <div className="eyebrow">WHY Q-DEV</div>
        </div>
        <div className="why-grid" style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 48, marginTop: 32 }}>
          {/* Left nav */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {features.map((f, i) => (
              <button key={i} onClick={() => setActive(i)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 16,
                  padding: '16px 20px', borderRadius: 16, textAlign: 'left',
                  background: active === i ? 'rgba(43,127,255,0.06)' : 'transparent',
                  border: active === i ? '1px solid rgba(43,127,255,0.15)' : '1px solid transparent',
                  transition: 'all 0.25s ease', cursor: 'pointer',
                }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: active === i ? '#2B7FFF' : 'var(--text-2)', fontWeight: 500 }}>{f.num}</span>
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: 15, fontWeight: active === i ? 700 : 600, color: active === i ? 'var(--text)' : 'var(--text-2)', transition: 'color 0.2s' }}>{f.title}</span>
              </button>
            ))}
          </div>

          {/* Right content */}
          <div className="glass-card" style={{ padding: 40, minHeight: 260, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 24, color: 'var(--text)', marginBottom: 12 }}>
              {features[active].title}
            </h3>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--text-2)', lineHeight: 1.7, marginBottom: 24 }}>
              {features[active].desc}
            </p>
            {/* Progress animation */}
            {features[active].animType === 'progress' && (
              <div style={{ height: 8, borderRadius: 999, background: 'rgba(43,127,255,0.1)', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: '95%', borderRadius: 999, background: 'linear-gradient(90deg,#2B7FFF,#00C2FF)', transition: 'width 1s cubic-bezier(0.22,1,0.36,1)' }} />
              </div>
            )}
            {features[active].animType === 'stack' && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {['React','Node.js','Solidity','Python','Discord.js','Next.js'].map((t, i) => (
                  <span key={t} className="tech-pill" style={{ animationDelay: `${i * 80}ms` }}>{t}</span>
                ))}
              </div>
            )}
            {features[active].animType === 'calendar' && (
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(43,127,255,0.08)', border: '1px solid rgba(43,127,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>📅</div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--primary)' }}>30-day post-launch guarantee</span>
              </div>
            )}
            {features[active].animType === 'chat' && (
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(43,127,255,0.08)', border: '1px solid rgba(43,127,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>💬</div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--primary)' }}>Always-open Discord channel</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:768px){
          .why-grid{grid-template-columns:1fr!important}
          .glass-card .stats-grid{grid-template-columns:repeat(2,1fr)!important}
        }
      `}</style>
    </section>
  );
}
