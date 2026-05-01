import { useEffect, useRef, useState } from 'react';

const steps = [
  { num:'01', title:'Discovery', desc:'Kick-off call, requirements doc, timeline scoping.' },
  { num:'02', title:'Architecture', desc:'Tech stack selection, DB schema, API contract design.' },
  { num:'03', title:'Build', desc:'Sprint-based development, staging previews every 5 days.' },
  { num:'04', title:'QA & Review', desc:'End-to-end testing, bug bounty pass, client UAT session.' },
  { num:'05', title:'Launch', desc:'Production deploy, DNS setup, monitoring dashboard live.' },
];

export default function Process() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    
    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const sectionProgress = Math.max(0, Math.min(1, (-rect.top) / (rect.height - vh)));
      setProgress(sectionProgress);
      
      if (scrollRef.current) {
        const maxScroll = scrollRef.current.scrollWidth - scrollRef.current.clientWidth;
        scrollRef.current.scrollLeft = sectionProgress * maxScroll;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="process" ref={sectionRef} style={{ background:'var(--surface-2)', position:'relative', minHeight:'200vh' }}>
      <div style={{ position:'sticky', top:0, height:'100vh', display:'flex', flexDirection:'column', justifyContent:'center', overflow:'hidden' }}>
        <div className="container-main">
          <div className="reveal" style={{ marginBottom:48 }}>
            <div className="eyebrow">THE PROCESS</div>
            <h2 className="section-headline">No Surprises. Only Delivery.</h2>
          </div>

          {/* Progress connector */}
          <div style={{ height:3, borderRadius:999, background:'rgba(43,127,255,0.1)', marginBottom:40, overflow:'hidden' }}>
            <div style={{ height:'100%', borderRadius:999, background:'linear-gradient(90deg,#2B7FFF,#00C2FF)', width:`${progress*100}%`, transition:'width 0.1s linear' }}/>
          </div>

          {/* Horizontal scroll container */}
          <div ref={scrollRef} style={{ display:'flex', gap:24, overflowX:'hidden', paddingBottom:20 }}>
            {steps.map((step, i) => {
              const isActive = progress > (i / steps.length) && progress <= ((i + 1) / steps.length);
              return (
                <div key={i} className="glass-card" style={{
                  minWidth:320, maxWidth:320, padding:32, position:'relative', overflow:'hidden', flexShrink:0,
                  borderColor: isActive ? 'rgba(43,127,255,0.4)' : undefined,
                  boxShadow: isActive ? 'var(--glass-shadow-1), 0 12px 40px rgba(43,127,255,0.15)' : undefined,
                  transition: 'border-color 0.3s, box-shadow 0.3s',
                }}>
                  {/* Big step number bg */}
                  <div style={{
                    position:'absolute', top:-10, right:10,
                    fontFamily:'var(--font-display)', fontWeight:900, fontSize:96,
                    color:'#2B7FFF', opacity: isActive ? 0.12 : 0.04,
                    lineHeight:1, pointerEvents:'none', transition:'opacity 0.3s',
                  }}>{step.num}</div>

                  <div style={{ position:'relative', zIndex:1 }}>
                    <div style={{ fontFamily:'var(--font-mono)', fontSize:12, color:'var(--primary)', letterSpacing:2, marginBottom:8 }}>STEP {step.num}</div>
                    <h3 style={{ fontFamily:'var(--font-heading)', fontWeight:700, fontSize:22, color:'var(--text)', marginBottom:12 }}>{step.title}</h3>
                    <p style={{ fontFamily:'var(--font-body)', fontSize:15, color:'var(--text-2)', lineHeight:1.6 }}>{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
