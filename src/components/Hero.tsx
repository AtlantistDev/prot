import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const taglines = ['Full-Stack Web','Discord Bots','Web3 & DeFi','UI Systems','API Automation'];

export default function Hero() {
  const [displayText, setDisplayText] = useState('');
  const [currentTag, setCurrentTag] = useState(0);
  const [counter, setCounter] = useState(0);
  const counterRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Animated mesh gradient background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animId: number, time = 0, mx = 0.5, my = 0.5;

    const resize = () => {
      canvas.width = canvas.offsetWidth * (window.devicePixelRatio || 1);
      canvas.height = canvas.offsetHeight * (window.devicePixelRatio || 1);
      ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);
    };
    resize();
    window.addEventListener('resize', resize);
    const onMouse = (e: MouseEvent) => { mx = e.clientX / window.innerWidth; my = e.clientY / window.innerHeight; };
    window.addEventListener('mousemove', onMouse);

    const render = () => {
      time += 0.003;
      const w = canvas.offsetWidth, h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);
      const orbs = [
        { x: w*(0.2+0.15*Math.sin(time*0.7)), y: h*(0.3+0.2*Math.cos(time*0.5)), r: 400, c: '43,127,255', o: 0.06 },
        { x: w*(0.7+0.1*Math.cos(time*0.4))+(mx-0.5)*80, y: h*(0.5+0.15*Math.sin(time*0.6))+(my-0.5)*60, r: 350, c: '0,194,255', o: 0.04 },
        { x: w*(0.5+0.2*Math.sin(time*0.3)), y: h*(0.7+0.1*Math.cos(time*0.8)), r: 300, c: '0,64,187', o: 0.05 },
      ];
      orbs.forEach(orb => {
        const g = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
        g.addColorStop(0, `rgba(${orb.c},${orb.o})`);
        g.addColorStop(1, `rgba(${orb.c},0)`);
        ctx.beginPath(); ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI*2);
        ctx.fillStyle = g; ctx.fill();
      });
      animId = requestAnimationFrame(render);
    };
    render();
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); window.removeEventListener('mousemove', onMouse); };
  }, []);

  // Scramble text
  useEffect(() => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const final = "WE BUILD WHAT\nOTHERS CAN'T.";
    let frame = 0;
    const total = 28;
    const timer = setTimeout(() => {
      const iv = setInterval(() => {
        frame++;
        if (frame >= total) { setDisplayText(final); clearInterval(iv); return; }
        const p = frame / total;
        const rev = Math.floor(p * final.length);
        let r = '';
        for (let i = 0; i < final.length; i++) {
          if (' \n\'.'.includes(final[i])) r += final[i];
          else if (i < rev) r += final[i];
          else r += chars[Math.floor(Math.random() * chars.length)];
        }
        setDisplayText(r);
      }, 35);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  // Rotating tagline
  useEffect(() => {
    const iv = setInterval(() => setCurrentTag(p => (p + 1) % taglines.length), 2500);
    return () => clearInterval(iv);
  }, []);

  // Counter
  const animateCounter = useCallback(() => {
    const dur = 2000, tgt = 50, start = Date.now();
    const step = () => {
      const p = Math.min((Date.now() - start) / dur, 1);
      setCounter(Math.floor((1 - Math.pow(1 - p, 3)) * tgt));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { animateCounter(); obs.disconnect(); } }, { threshold: 0.3 });
    if (counterRef.current) obs.observe(counterRef.current);
    return () => obs.disconnect();
  }, [animateCounter]);

  return (
    <section id="hero" style={{ position:'relative', minHeight:'100vh', display:'flex', alignItems:'center', overflow:'hidden', background:'var(--base)' }}>
      <canvas ref={canvasRef} style={{ position:'absolute', inset:0, width:'100%', height:'100%' }} />

      {/* Dot pattern */}
      <div style={{ position:'absolute', inset:0, pointerEvents:'none', opacity:0.03 }}>
        <svg width="100%" height="100%"><defs><pattern id="dots" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#2B7FFF"/></pattern></defs><rect width="100%" height="100%" fill="url(#dots)"/></svg>
      </div>

      <div className="container-main" style={{ position:'relative', zIndex:10, width:'100%', paddingTop:140, paddingBottom:100 }}>
        <div style={{ display:'flex', flexDirection:'column', gap:64 }} className="hero-grid">
          <div style={{ display:'grid', gridTemplateColumns:'1fr', gap:48 }} className="hero-cols">
            {/* Left */}
            <div style={{ flex:1, minWidth:0 }}>
              {/* Badge */}
              <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.2,duration:0.6}}
                style={{ display:'inline-flex', alignItems:'center', gap:8, marginBottom:32, padding:'8px 16px', borderRadius:999, background:'rgba(43,127,255,0.06)', border:'1px solid rgba(43,127,255,0.12)' }}>
                <span style={{ position:'relative', display:'flex', width:10, height:10 }}>
                  <span style={{ position:'absolute', display:'inline-flex', width:'100%', height:'100%', borderRadius:'50%', background:'#34d399', opacity:0.75, animation:'pulse-ring 1.5s cubic-bezier(0,0,0.2,1) infinite' }}/>
                  <span style={{ position:'relative', display:'inline-flex', borderRadius:'50%', width:10, height:10, background:'#34d399' }}/>
                </span>
                <span style={{ fontFamily:'var(--font-mono)', fontSize:12, color:'var(--text-2)', letterSpacing:'0.5px' }}>Available for new projects</span>
              </motion.div>

              {/* Headline */}
              <motion.h1 initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.5}}
                style={{ fontFamily:'var(--font-display)', fontWeight:900, fontSize:'clamp(48px,9vw,110px)', color:'var(--text)', lineHeight:0.9, letterSpacing:'-0.045em', whiteSpace:'pre-line', marginBottom:32 }}>
                {displayText.split('\n').map((line, i) => (
                  <span key={i}>{i === 1 ? <span className="gradient-text">{line}</span> : line}{i === 0 && <br />}</span>
                ))}
              </motion.h1>

              {/* Rotating tagline */}
              <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:1.2,duration:0.6}}
                style={{ display:'flex', alignItems:'center', gap:12, marginBottom:32 }}>
                <span style={{ fontFamily:'var(--font-heading)', fontWeight:700, fontSize:'clamp(16px,2vw,24px)', color:'var(--text-2)' }}>Experts in</span>
                <div style={{ position:'relative', overflow:'hidden', height:30 }}>
                  <AnimatePresence mode="wait">
                    <motion.span key={currentTag} style={{ display:'block', fontFamily:'var(--font-heading)', fontWeight:700, fontSize:'clamp(16px,2vw,24px)', color:'#2B7FFF', whiteSpace:'nowrap' }}
                      initial={{y:30,opacity:0}} animate={{y:0,opacity:1}} exit={{y:-30,opacity:0}} transition={{type:'spring',stiffness:200,damping:20}}>
                      {taglines[currentTag]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* Sub-copy */}
              <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:1.4,duration:0.6}}
                style={{ fontFamily:'var(--font-body)', fontSize:18, color:'var(--text-2)', maxWidth:580, lineHeight:1.75, marginBottom:40 }}>
                Q-Developments is a professional dev studio engineering digital products for startups, enterprises, and everything in between.
              </motion.p>

              {/* CTAs */}
              <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:1.6,duration:0.6}}
                style={{ display:'flex', alignItems:'center', gap:16, flexWrap:'wrap', marginBottom:40 }}>
                <motion.a href="#contact" className="btn-primary" whileHover={{scale:1.03}} whileTap={{scale:0.97}}>
                  Start a Project <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </motion.a>
                <motion.a href="#work" className="btn-ghost" whileHover={{scale:1.03}} whileTap={{scale:0.97}}>
                  Browse Our Work ↓
                </motion.a>
              </motion.div>

              {/* Social proof */}
              <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:2,duration:0.6}}
                style={{ display:'flex', alignItems:'center', gap:16 }}>
                <div style={{ display:'flex' }}>
                  {['Q','A','R','M','J'].map((c,i) => (
                    <div key={i} style={{ width:36, height:36, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:12, fontWeight:700, background:`linear-gradient(135deg,${i%2===0?'#2B7FFF':'#0040BB'},${i%2===0?'#00C2FF':'#2B7FFF'})`, border:'2px solid var(--base)', marginLeft:i>0?-10:0, zIndex:5-i }}>{c}</div>
                  ))}
                </div>
                <div>
                  <div style={{ fontFamily:'var(--font-heading)', fontSize:14, fontWeight:700, color:'var(--text)' }}>50+ Clients</div>
                  <div style={{ fontFamily:'var(--font-mono)', fontSize:11, color:'var(--text-2)' }}>shipped this year</div>
                </div>
              </motion.div>
            </div>

            {/* Right — Abstract Premium Visuals */}
            <motion.div ref={counterRef} className="hero-right"
              initial={{opacity:0,x:60}} animate={{opacity:1,x:0}} transition={{delay:1,duration:0.9,ease:[0.22,1,0.36,1]}}
              style={{ width:'100%', maxWidth:420, flexShrink:0, position:'relative', height: 400 }}>
              
              {/* Main floating abstract card */}
              <motion.div className="glass-card" style={{ 
                  position:'absolute', top: 20, right: 0, width: 320, height: 380, 
                  padding: 32, display:'flex', flexDirection:'column', justifyContent:'space-between',
                  borderRadius: 32, overflow:'hidden', zIndex: 2
                }}
                animate={{y:[0,-10,0], rotate:[0,1,0]}} transition={{duration:8,repeat:Infinity,ease:'easeInOut'}}>
                
                {/* Decorative glowing orb inside card */}
                <div style={{ position:'absolute', top: -50, right: -50, width: 200, height: 200, borderRadius:'50%', background:'radial-gradient(circle, rgba(43,127,255,0.4) 0%, transparent 70%)', filter:'blur(20px)' }}/>
                
                <div>
                  <div style={{ fontFamily:'var(--font-mono)', fontSize:12, color:'var(--text-2)', letterSpacing: 2, marginBottom: 12 }}>PERFORMANCE</div>
                  <div className="gradient-text" style={{ fontFamily:'var(--font-display)', fontWeight:900, fontSize:80, lineHeight:0.9, letterSpacing:'-0.02em' }}>{counter}+</div>
                  <div style={{ fontFamily:'var(--font-heading)', fontSize:18, fontWeight:700, color:'var(--text)', marginTop:8 }}>Projects Delivered</div>
                </div>

                <div style={{ display:'flex', flexDirection:'column', gap:16, position:'relative', zIndex:1 }}>
                  {[
                    { label:'98% Client Satisfaction', color:'#2B7FFF' },
                    { label:'30+ Bots & Systems Live', color:'#00C2FF' }
                  ].map((s,i)=>(
                    <div key={i} style={{ display:'flex', alignItems:'center', gap:12 }}>
                      <div style={{ width: 8, height: 8, borderRadius: '50%', background: s.color, boxShadow: `0 0 10px ${s.color}` }}/>
                      <span style={{ fontFamily:'var(--font-body)', fontSize:15, color:'var(--text)', fontWeight: 500 }}>{s.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Secondary floating tech card */}
              <motion.div className="glass-card" style={{
                position:'absolute', bottom: -20, left: -20, width: 220, padding: 20,
                borderRadius: 24, zIndex: 3, backdropFilter: 'blur(40px)', background: 'var(--nav-bg)'
              }}
                animate={{y:[0, 8, 0], rotate:[0,-1,0]}} transition={{duration:6,repeat:Infinity,ease:'easeInOut', delay: 1}}>
                <div style={{ display:'flex', alignItems:'center', gap: 12, marginBottom: 16 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(43,127,255,0.1)', display:'flex', alignItems:'center', justifyContent:'center', color: '#2B7FFF' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
                  </div>
                  <div style={{ fontFamily:'var(--font-heading)', fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>Modern Stack</div>
                </div>
                <div style={{ display:'flex', flexWrap:'wrap', gap: 6 }}>
                  {['React', 'Next.js', 'Node', 'Solidity'].map(tech => (
                    <span key={tech} style={{ padding: '4px 10px', fontSize: 11, fontFamily: 'var(--font-mono)', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text-2)' }}>{tech}</span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div initial={{opacity:0}} animate={{opacity:0.4}} transition={{delay:2.5,duration:1}}
        style={{ position:'absolute', bottom:32, left:'50%', transform:'translateX(-50%)', display:'flex', flexDirection:'column', alignItems:'center', gap:8 }}>
        <span style={{ fontFamily:'var(--font-mono)', fontSize:10, color:'var(--text-2)', letterSpacing:2 }}>SCROLL</span>
        <div style={{ width:20, height:32, borderRadius:999, border:'1.5px solid var(--border)', display:'flex', justifyContent:'center', paddingTop:6 }}>
          <motion.div style={{ width:4, height:8, borderRadius:999, background:'var(--primary)' }}
            animate={{y:[0,8,0],opacity:[1,0.3,1]}} transition={{duration:1.5,repeat:Infinity,ease:'easeInOut'}}/>
        </div>
      </motion.div>

      <style>{`
        @media(min-width:1024px){.hero-cols{grid-template-columns:1fr 360px!important}}
        @media(max-width:1023px){.hero-right{display:none!important}}
      `}</style>
    </section>
  );
}
