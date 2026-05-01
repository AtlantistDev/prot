import { useState, useRef, useEffect } from 'react';

const services = [
  { id:'a', title:'Website Services', desc:'High-performance web applications built with modern frameworks. From landing pages to full-stack platforms.', tech:['React','Next.js','Webflow'], icon:<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#2B7FFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>, span:'wide' },
  { id:'b', title:'Discord Bot Development', desc:'Custom bots that power communities with moderation, economy, and engagement systems.', tech:['Node.js','Python','Discord.js'], icon:<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#00C2FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"></rect><circle cx="12" cy="5" r="2"></circle><path d="M12 7v4"></path><line x1="8" y1="16" x2="8" y2="16"></line><line x1="16" y1="16" x2="16" y2="16"></line></svg>, span:'normal' },
  { id:'c', title:'', desc:'', tech:[], icon:null, span:'stat', statNum:'30+', statLabel:'Bots in Production' },
  { id:'d', title:'Web3 & Blockchain', desc:'Smart contracts, dApps, and DeFi protocols built on battle-tested infrastructure.', tech:['Solidity','Ethereum','Polygon'], icon:<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0040BB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>, span:'normal' },
  { id:'e', title:'UI/UX Design', desc:'Design systems and interfaces that feel intuitive and look premium.', tech:['Figma','Framer','Design Systems'], icon:<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#2B7FFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="13.5" cy="10.5" r="1.5"></circle><line x1="15.5" y1="15.5" x2="21" y2="21"></line><path d="M21 10.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8.5"></path><path d="M10.5 13.5l3-3"></path><path d="M15 12h.01"></path><path d="M12 15h.01"></path></svg>, span:'normal' },
  { id:'f', title:'Automation & APIs', desc:'Streamline workflows with custom integrations, webhooks, and RESTful APIs.', tech:['REST','Webhooks','Python'], icon:<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#00C2FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>, span:'normal' },
  { id:'g', title:'Custom Dashboards', desc:'Real-time analytics dashboards with beautiful charts and live data feeds for any business need.', tech:['React','Supabase','Chart.js'], icon:<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#2B7FFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>, span:'full' },
];

export default function Services() {
  return (
    <section id="services" className="section-gap" style={{ background:'var(--base)' }}>
      <div className="container-main">
        <div className="reveal">
          <div className="eyebrow">WHAT WE DO</div>
          <h2 className="section-headline" style={{ marginBottom:64 }}>Every Stack. Every Scale.</h2>
        </div>

        <div className="services-grid stagger">
          {services.map(s => (
            <SpotlightCard key={s.id} service={s} />
          ))}
        </div>
      </div>

      <style>{`
        .services-grid{display:grid;grid-template-columns:repeat(12,1fr);gap:20px}
        .scard-wide{grid-column:span 7}
        .scard-normal{grid-column:span 5}
        .scard-stat{grid-column:span 5}
        .scard-full{grid-column:span 12}
        @media(max-width:1024px){
          .scard-wide,.scard-normal,.scard-stat{grid-column:span 6}
          .scard-full{grid-column:span 12}
        }
        @media(max-width:768px){
          .services-grid{grid-template-columns:1fr}
          .scard-wide,.scard-normal,.scard-stat,.scard-full{grid-column:span 1}
        }
      `}</style>
    </section>
  );
}

function SpotlightCard({ service: s }: { service: typeof services[0] }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHover, setIsHover] = useState(false);

  const handleMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const cls = s.span === 'wide' ? 'scard-wide' : s.span === 'full' ? 'scard-full' : s.span === 'stat' ? 'scard-stat' : 'scard-normal';

  return (
    <div ref={cardRef} className={`glass-card reveal ${cls}`}
      onMouseMove={handleMove} onMouseEnter={() => setIsHover(true)} onMouseLeave={() => setIsHover(false)}
      style={{ padding: s.span === 'stat' ? 32 : 32, position:'relative', overflow:'hidden', minHeight: s.span === 'full' ? 140 : s.span === 'stat' ? 180 : 220 }}>
      
      {/* Spotlight glow */}
      {isHover && (
        <div style={{
          position:'absolute', top: mousePos.y - 110, left: mousePos.x - 110,
          width:220, height:220, borderRadius:'50%',
          background:'radial-gradient(circle, rgba(43,127,255,0.15) 0%, transparent 70%)',
          pointerEvents:'none', transition:'opacity 0.3s', zIndex:0,
        }}/>
      )}

      {s.span === 'stat' ? (
        <div style={{ position:'relative', zIndex:1, textAlign:'center', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', height:'100%' }}>
          <div className="gradient-text" style={{ fontFamily:'var(--font-display)', fontWeight:900, fontSize:56, lineHeight:1 }}>{s.statNum}</div>
          <div style={{ fontFamily:'var(--font-body)', fontSize:14, color:'var(--text-2)', marginTop:8 }}>{s.statLabel}</div>
        </div>
      ) : (
        <div style={{ position:'relative', zIndex:1 }}>
          <div style={{ fontSize:40, marginBottom:16 }}>{s.icon}</div>
          <h3 style={{ fontFamily:'var(--font-heading)', fontWeight:700, fontSize: s.span==='wide'?28:22, color:'var(--text)', marginBottom:8 }}>{s.title}</h3>
          <p style={{ fontFamily:'var(--font-body)', fontSize:15, color:'var(--text-2)', lineHeight:1.6, marginBottom:20, maxWidth:480 }}>{s.desc}</p>
          <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
            {s.tech.map(t => <span key={t} className="tech-pill">{t}</span>)}
          </div>
          {isHover && (
            <div style={{ position:'absolute', top:32, right:32, fontFamily:'var(--font-heading)', fontSize:13, fontWeight:700, color:'var(--primary)', opacity:0.8, transition:'opacity 0.3s' }}>
              Explore →
            </div>
          )}
        </div>
      )}
    </div>
  );
}
