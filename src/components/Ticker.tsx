export default function Ticker() {
  const topItems = ['Website Dev','Discord Bots','Web3 & DeFi','UI/UX Design','API Automation','NFT Platforms','Custom Dashboards','Mobile Apps'];
  const bottomItems = ['React','Next.js','Solidity','Node.js','Figma','Python','Framer','Supabase'];
  const sep = ' ◆ ';
  const topText = topItems.join(sep) + sep;
  const bottomText = bottomItems.join(' · ') + ' · ';

  return (
    <section style={{ background:'var(--surface-2)', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)', overflow:'hidden', padding:'20px 0' }}>
      {/* Top row — L to R */}
      <div style={{ overflow:'hidden', marginBottom:8 }}>
        <div style={{ display:'flex', animation:'marquee-left 30s linear infinite', width:'max-content' }}>
          {[0,1].map(i=>(
            <span key={i} style={{ fontFamily:'var(--font-heading)', fontWeight:700, fontSize:18, letterSpacing:'-0.01em', whiteSpace:'nowrap', paddingRight:0 }}>
              {topItems.map((item,j)=>(
                <span key={j}>
                  <span style={{ color:j%2===0?'#2B7FFF':'#0040BB' }}>{item}</span>
                  <span style={{ color:'#00C2FF', margin:'0 16px' }}>◆</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
      {/* Bottom row — R to L */}
      <div style={{ overflow:'hidden' }}>
        <div style={{ display:'flex', animation:'marquee-right 40s linear infinite', width:'max-content' }}>
          {[0,1].map(i=>(
            <span key={i} style={{ fontFamily:'var(--font-mono)', fontSize:13, color:'var(--text-2)', whiteSpace:'nowrap', opacity:0.6 }}>
              {bottomText}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
