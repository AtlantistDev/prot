import { useState, useRef } from 'react';
import { motion } from 'framer-motion';

const projects = [
  { title: 'QMusic Spotify Replica', cat: 'Website Platforms', year: '2026', tech: ['Node.JS', 'React', 'Scrape'], featured: true, color: '#2B7FFF', image: 'https://i.ibb.co.com/MDxTM2m9/Screenshot-2026-04-29-at-02-26-18-Music-App.png', link: 'https://music.qdevs.site/' },
  { title: 'QBox AI', cat: 'Website Platforms', year: '2026', tech: ['Node.js', 'React', 'Rest API', 'Goolang'], featured: false, color: '#00C2FF', image: 'https://i.ibb.co.com/nsVBsJZh/Screenshot-2026-04-29-at-02-25-17-QBox-AI-Premium-Multi-Model-AI-Chat.png', link: 'https://ai.qdevs.site/' },
  { title: 'NullAssets Community', cat: 'Website Forums', year: '2026', tech: ['PHP', 'CMS', 'JS', 'HTML', 'CSS'], featured: false, color: '#0040BB', image: 'https://i.ibb.co.com/BHBJFNMn/Screenshot-2026-04-29-at-02-27-02-19-Null-Assets-Leaked-Resources-Development.png', link: '#' },
  { title: 'PixelVault MarketPlace', cat: 'CMS', year: '2026', tech: ['PHP', 'JS', 'Tailwind', 'MySQL',], featured: false, color: '#2B7FFF', image: 'https://i.ibb.co.com/HDMCMS8f/image.png', link: '#' },
  { title: 'PixelVault MarketPlace 2', cat: 'CMS', year: '2026', tech: ['PHP', 'JS', 'Tailwind', 'MySQL',], featured: false, color: '#00C2FF', image: 'https://i.ibb.co.com/mVpNsSVr/i123mage.png', link: '' },
  { title: 'Defirst Photo Studio', cat: 'CMS', year: '2026', tech: ['PHP', 'JS', 'Tailwind', 'MySQL'], featured: false, color: '#0040BB', image: 'https://i.ibb.co.com/spnbttwk/60-C85-FAF-28-EC-4-F25-A993-881-B1-A0-C2738.png', link: 'https://defirst.pro' },
];

export default function Portfolio() {
  return (
    <section id="work" className="section-gap" style={{ background: 'var(--surface-1)' }}>
      <div className="container-main">
        <div className="reveal">
          <div className="eyebrow">SELECTED WORK</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(40px,6vw,80px)', lineHeight: 1.05, letterSpacing: '-0.04em', marginBottom: 64 }}>
            Our Work.<br /><span style={{ color: '#2B7FFF' }}>Their Results.</span>
          </h2>
        </div>

        <div className="portfolio-grid stagger">
          {projects.map((p, i) => (
            <TiltCard key={i} project={p} index={i} />
          ))}
        </div>

        <div className="reveal" style={{ textAlign: 'center', marginTop: 56 }}>
          <a href="#" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 16, color: 'var(--primary)', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            View Full Portfolio <span>→</span>
          </a>
        </div>
      </div>

      <style>{`
        .portfolio-grid{display:grid;gap:20px;grid-template-columns:1fr 1fr}
        .portfolio-grid>:first-child{grid-row:span 2}
        @media(max-width:768px){.portfolio-grid{grid-template-columns:1fr}.portfolio-grid>:first-child{grid-row:span 1}}
      `}</style>
    </section>
  );
}

function TiltCard({ project: p, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});
  const [isHover, setIsHover] = useState(false);

  const handleMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setStyle({
      transform: `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) scale(1.02)`,
      boxShadow: `${-x * 30}px ${y * 30}px 50px rgba(43,127,255,0.15)`,
    });
  };

  const handleLeave = () => {
    setStyle({ transform: 'perspective(1000px) rotateY(0) rotateX(0) scale(1)', boxShadow: 'none' });
    setIsHover(false);
  };

  return (
    <div ref={ref} className="glass-card reveal"
      onMouseMove={handleMove} onMouseEnter={() => setIsHover(true)} onMouseLeave={handleLeave}
      style={{
        ...style,
        padding: 0, overflow: 'hidden', position: 'relative',
        minHeight: index === 0 ? 460 : 260,
        transition: 'transform 0.2s ease-out, box-shadow 0.3s ease',
        cursor: 'pointer',
        border: '1px solid rgba(255,255,255,0.1)'
      }}>

      {/* Background Image */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: `url(${p.image})`, backgroundSize: 'cover', backgroundPosition: 'center',
        transform: isHover ? 'scale(1.05)' : 'scale(1)', transition: 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)'
      }} />

      {/* Dark overlay for readability */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: `linear-gradient(to top, rgba(5,8,15,0.95) 0%, rgba(5,8,15,0.6) 50%, rgba(5,8,15,0.2) 100%)`,
      }} />

      {/* Holographic shimmer on hover */}
      {isHover && (
        <div style={{
          position: 'absolute', inset: 0, zIndex: 2,
          background: 'linear-gradient(105deg, transparent 20%, rgba(43,127,255,0.1) 45%, rgba(0,194,255,0.1) 55%, transparent 80%)',
          backgroundSize: '200% 100%',
          animation: 'shimmer 2s linear infinite',
          pointerEvents: 'none',
        }} />
      )}

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 3, padding: 32, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
        {/* Badge */}
        <div style={{
          position: 'absolute', top: 24, right: 24,
          padding: '6px 14px', borderRadius: 999,
          fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 500,
          background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
          backdropFilter: 'blur(12px)', color: '#fff',
        }}>{p.cat}</div>

        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'rgba(255,255,255,0.6)', marginBottom: 8, letterSpacing: 1 }}>{p.year}</div>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: index === 0 ? 32 : 24, color: '#fff', marginBottom: 16 }}>{p.title}</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
            {p.tech.map(t => <span key={t} style={{
              padding: '4px 12px', borderRadius: 999, fontFamily: 'var(--font-mono)', fontSize: 11,
              background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff'
            }}>{t}</span>)}
          </div>
          <motion.a
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            animate={{ x: isHover ? 5 : 0 }} transition={{ duration: 0.2 }}
            style={{ fontFamily: 'var(--font-heading)', fontSize: 14, fontWeight: 700, color: '#00C2FF', display: 'inline-flex', alignItems: 'center', gap: 6, textDecoration: 'none' }}
          >
            View Project <span>→</span>
          </motion.a>
        </div>
      </div>
    </div>
  );
}
