export default function Footer() {
  return (
    <footer style={{ background:'#05080F', borderTop:'1px solid rgba(255,255,255,0.05)', padding:'48px 0 24px' }}>
      <div className="container-main">
        <div className="footer-grid" style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:48, marginBottom:40 }}>
          {/* Left */}
          <div>
            <div style={{ fontFamily:'var(--font-heading)', fontWeight:700, fontSize:20, color:'#fff', marginBottom:8 }}>Q-Developments</div>
            <div style={{ fontFamily:'var(--font-mono)', fontSize:13, color:'#7A8FAD', marginBottom:20 }}>Ship Faster. Build Better.</div>
            <div style={{ display:'flex', gap:12 }}>
              {[
                { label:'Discord', path:'M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03z' },
                { label:'GitHub', path:'M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z' },
                { label:'Twitter', path:'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
              ].map(social => (
                <a key={social.label} href="#" aria-label={social.label}
                  style={{
                    width:36, height:36, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center',
                    background:'rgba(255,255,255,0.05)', color:'#7A8FAD',
                    transition:'all 0.25s',
                  }}
                  onMouseEnter={e => { (e.target as HTMLElement).style.color = '#2B7FFF'; (e.target as HTMLElement).style.background = 'rgba(43,127,255,0.1)'; }}
                  onMouseLeave={e => { (e.target as HTMLElement).style.color = '#7A8FAD'; (e.target as HTMLElement).style.background = 'rgba(255,255,255,0.05)'; }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d={social.path}/></svg>
                </a>
              ))}
            </div>
          </div>

          {/* Center links */}
          <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
            {['Services','Work','Pricing','FAQ','Contact'].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} style={{
                fontFamily:'var(--font-body)', fontSize:14, color:'#7A8FAD',
                transition:'color 0.15s',
              }}
                onMouseEnter={e => (e.target as HTMLElement).style.color = '#2B7FFF'}
                onMouseLeave={e => (e.target as HTMLElement).style.color = '#7A8FAD'}>
                {l}
              </a>
            ))}
          </div>

          {/* Right */}
          <div style={{ textAlign:'right' }}>
            <div style={{ fontFamily:'var(--font-body)', fontSize:13, color:'#7A8FAD', marginBottom:12 }}>
              Built with Framer. Powered by coffee.
            </div>
            <a href="#contact" style={{ fontFamily:'var(--font-heading)', fontWeight:700, fontSize:14, color:'#2B7FFF' }}>
              Start a project →
            </a>
          </div>
        </div>

        {/* Decorative gradient line */}
        <div style={{ height:1, background:'linear-gradient(90deg, transparent, #2B7FFF, #00C2FF, transparent)', marginBottom:24, opacity:0.3 }}/>

        {/* Bottom bar */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:12 }}>
          <span style={{ fontFamily:'var(--font-body)', fontSize:13, color:'#7A8FAD' }}>© 2025 Q-Developments</span>
          <div style={{ display:'flex', gap:24 }}>
            <a href="#" style={{ fontFamily:'var(--font-body)', fontSize:13, color:'#7A8FAD' }}>Privacy Policy</a>
            <a href="#" style={{ fontFamily:'var(--font-body)', fontSize:13, color:'#7A8FAD' }}>Terms of Service</a>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:768px){.footer-grid{grid-template-columns:1fr!important;text-align:left!important}.footer-grid>div:last-child{text-align:left!important}}
      `}</style>
    </footer>
  );
}
