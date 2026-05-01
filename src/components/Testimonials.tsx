const testimonials = [
  { quote:'Q-Dev delivered our DeFi platform 2 weeks ahead of schedule. The code quality was exceptional.', name:'Alex Chen', role:'CTO', company:'NexTrade', type:'Web3' },
  { quote:'Best Discord bot developers we\'ve worked with. Our community engagement tripled.', name:'Sarah Kim', role:'Community Lead', company:'Pulse DAO', type:'Discord' },
  { quote:'The dashboard they built handles 10M+ data points without breaking a sweat.', name:'Marcus Wright', role:'Product Manager', company:'StratoCloud', type:'SaaS' },
  { quote:'Their design system saved us months of work. Pixel-perfect and component-driven.', name:'Elena Ruiz', role:'Design Director', company:'AuraUI', type:'UI/UX' },
  { quote:'Seamless API integration across 5 platforms. Zero downtime since launch.', name:'David Park', role:'Engineering Lead', company:'FlowAPI', type:'API' },
  { quote:'They turned our NFT vision into a reality. Minting was flawless on day one.', name:'Jordan Blake', role:'Founder', company:'ChainMint', type:'Web3' },
  { quote:'Professional, responsive, and incredibly skilled. Q-Dev is our go-to studio.', name:'Nina Patel', role:'CEO', company:'Vertex Labs', type:'Web' },
  { quote:'The bot handles 50K+ users daily without issues. Incredible engineering.', name:'Tom Reeves', role:'Server Admin', company:'GameVerse', type:'Discord' },
];

export default function Testimonials() {
  const row1 = testimonials.slice(0, 4);
  const row2 = testimonials.slice(4);

  return (
    <section className="section-gap" style={{ background:'var(--base)', overflow:'hidden' }}>
      <div className="container-main">
        <div className="reveal" style={{ marginBottom:56 }}>
          <div className="eyebrow">CLIENT STORIES</div>
          <h2 className="section-headline">Trusted. Proven. Shipped.</h2>
        </div>
      </div>

      {/* Row 1 — left to right */}
      <div style={{ overflow:'hidden', marginBottom:20 }}>
        <div style={{ display:'flex', animation:'marquee-left 45s linear infinite', width:'max-content' }}>
          {[...row1, ...row1].map((t, i) => <TestimonialCard key={i} t={t} />)}
        </div>
      </div>

      {/* Row 2 — right to left */}
      <div style={{ overflow:'hidden' }}>
        <div style={{ display:'flex', animation:'marquee-right 50s linear infinite', width:'max-content' }}>
          {[...row2, ...row2].map((t, i) => <TestimonialCard key={i} t={t} />)}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ t }: { t: typeof testimonials[0] }) {
  return (
    <div className="glass-card" style={{
      width:380, padding:28, margin:'0 10px', flexShrink:0, position:'relative', overflow:'hidden',
    }}>
      {/* Type badge */}
      <div style={{
        position:'absolute', top:16, right:16, padding:'3px 10px', borderRadius:999,
        fontFamily:'var(--font-mono)', fontSize:10, color:'var(--text-2)',
        background:'rgba(43,127,255,0.06)', border:'1px solid rgba(43,127,255,0.1)',
      }}>{t.type}</div>

      {/* Quote mark */}
      <div style={{ fontFamily:'var(--font-display)', fontWeight:900, fontSize:56, color:'#2B7FFF', opacity:0.15, lineHeight:1, marginBottom:8 }}>"</div>

      <p style={{ fontFamily:'var(--font-body)', fontSize:15, color:'var(--text)', lineHeight:1.65, marginBottom:20, minHeight:72 }}>{t.quote}</p>

      {/* Stars */}
      <div style={{ marginBottom:16, display:'flex', gap:2 }}>
        {[1,2,3,4,5].map(i => <span key={i} style={{ color:'#2B7FFF', fontSize:14 }}>★</span>)}
      </div>

      {/* Author */}
      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        <div style={{
          width:40, height:40, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center',
          fontWeight:700, fontSize:14, color:'#fff',
          background:'linear-gradient(135deg,#2B7FFF,#00C2FF)',
        }}>{t.name[0]}</div>
        <div>
          <div style={{ fontFamily:'var(--font-heading)', fontWeight:700, fontSize:14, color:'var(--text)' }}>{t.name}</div>
          <div style={{ fontFamily:'var(--font-body)', fontSize:12, color:'var(--text-2)' }}>{t.role}, {t.company}</div>
        </div>
      </div>
    </div>
  );
}
