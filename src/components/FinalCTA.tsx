import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function FinalCTA() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [displayText, setDisplayText] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggered = useRef(false);

  // WebGL-like fluid canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animId: number, time = 0, mx = 0.5, my = 0.5;
    const resize = () => {
      canvas.width = canvas.offsetWidth * (window.devicePixelRatio || 1);
      canvas.height = canvas.offsetHeight * (window.devicePixelRatio || 1);
    };
    resize();
    window.addEventListener('resize', resize);
    const onMouse = (e: MouseEvent) => { mx = e.clientX / window.innerWidth; my = e.clientY / window.innerHeight; };
    window.addEventListener('mousemove', onMouse);
    const render = () => {
      time += 0.005;
      const w = canvas.offsetWidth, h = canvas.offsetHeight;
      const dpr = window.devicePixelRatio || 1;
      ctx.clearRect(0, 0, w * dpr, h * dpr);
      ctx.save();
      ctx.scale(dpr, dpr);
      const blobs = [
        { x: w * (0.3 + 0.2 * Math.sin(time * 0.5)) + (mx - 0.5) * 100, y: h * (0.4 + 0.15 * Math.cos(time * 0.7)) + (my - 0.5) * 80, r: 300, c: '43,127,255' },
        { x: w * (0.7 + 0.15 * Math.cos(time * 0.3)), y: h * (0.6 + 0.2 * Math.sin(time * 0.6)), r: 250, c: '0,194,255' },
        { x: w * (0.5 + 0.1 * Math.sin(time * 0.8)), y: h * (0.3 + 0.1 * Math.cos(time * 0.4)), r: 200, c: '0,64,187' },
      ];
      blobs.forEach(b => {
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        g.addColorStop(0, `rgba(${b.c},0.12)`);
        g.addColorStop(1, `rgba(${b.c},0)`);
        ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = g; ctx.fill();
      });
      ctx.restore();
      animId = requestAnimationFrame(render);
    };
    render();
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); window.removeEventListener('mousemove', onMouse); };
  }, []);

  // Scramble text on scroll
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !triggered.current) {
        triggered.current = true;
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        const final = "LET'S BUILD SOMETHING REAL.";
        let frame = 0;
        const total = 24;
        const iv = setInterval(() => {
          frame++;
          if (frame >= total) { setDisplayText(final); clearInterval(iv); return; }
          const p = frame / total, rev = Math.floor(p * final.length);
          let r = '';
          for (let i = 0; i < final.length; i++) {
            if (' \'.'.includes(final[i])) r += final[i];
            else if (i < rev) r += final[i];
            else r += chars[Math.floor(Math.random() * chars.length)];
          }
          setDisplayText(r);
        }, 40);
      }
    }, { threshold: 0.3 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <section id="contact" ref={sectionRef} style={{
        background:'#05080F', position:'relative', overflow:'hidden',
        padding:'140px 0', minHeight:'80vh', display:'flex', alignItems:'center',
      }}>
        <canvas ref={canvasRef} style={{ position:'absolute', inset:0, width:'100%', height:'100%', opacity:0.35, mixBlendMode:'screen' }} />
        
        {/* Radial glow */}
        <div style={{
          position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)',
          width:800, height:800, borderRadius:'50%',
          background:'radial-gradient(circle, rgba(43,127,255,0.08) 0%, transparent 60%)',
          pointerEvents:'none',
        }} />

        <div className="container-main" style={{ position:'relative', zIndex:10, textAlign:'center' }}>
          <h2 style={{
            fontFamily:'var(--font-display)', fontWeight:900,
            fontSize:'clamp(36px,7vw,80px)', color:'#FFFFFF',
            lineHeight:0.95, letterSpacing:'-0.04em', marginBottom:24,
            minHeight:'1.2em',
          }}>{displayText}</h2>

          <p style={{ fontFamily:'var(--font-body)', fontSize:20, color:'rgba(255,255,255,0.5)', marginBottom:48, maxWidth:500, margin:'0 auto 48px' }}>
            Drop your brief and we'll respond within 24 hours.
          </p>

          <div style={{ display:'flex', gap:16, justifyContent:'center', flexWrap:'wrap' }}>
            <motion.a href="https://discord.gg" target="_blank" className="btn-primary"
              whileHover={{ scale:1.03 }} whileTap={{ scale:0.97 }}>
              Join Our Discord
            </motion.a>
            <motion.button onClick={() => setModalOpen(true)}
              style={{
                display:'inline-flex', alignItems:'center', gap:8,
                padding:'14px 32px', fontFamily:'var(--font-heading)',
                fontWeight:700, fontSize:15, color:'#fff',
                background:'transparent', border:'1px solid rgba(255,255,255,0.2)',
                borderRadius:999, cursor:'pointer',
                transition:'all 0.25s',
              }}
              whileHover={{ scale:1.03, backgroundColor:'rgba(43,127,255,0.8)', borderColor:'transparent' }}
              whileTap={{ scale:0.97 }}>
              Send a Project Brief
            </motion.button>
          </div>

          {/* Floating tech pills */}
          <div style={{ position:'absolute', inset:0, pointerEvents:'none', overflow:'hidden' }}>
            {['JS','Python','Web3','Figma','React','Node','Sol'].map((t, i) => (
              <div key={t} style={{
                position:'absolute',
                top: `${15 + (i * 12) % 70}%`,
                left: `${5 + (i * 17) % 90}%`,
                padding:'4px 12px', borderRadius:999,
                fontFamily:'var(--font-mono)', fontSize:10,
                color:'rgba(255,255,255,0.15)',
                border:'1px solid rgba(255,255,255,0.05)',
                animation:`float-slow ${4 + i * 0.5}s ease-in-out infinite`,
                animationDelay:`${i * 0.3}s`,
              }}>{t}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {modalOpen && (
        <div style={{
          position:'fixed', inset:0, zIndex:100, display:'flex', alignItems:'center', justifyContent:'center',
          background:'rgba(0,0,0,0.6)', backdropFilter:'blur(8px)',
        }} onClick={() => setModalOpen(false)}>
          <motion.div
            initial={{ scale:0.9, opacity:0 }} animate={{ scale:1, opacity:1 }}
            onClick={e => e.stopPropagation()}
            style={{
              background:'rgba(12,17,32,0.9)', border:'1px solid rgba(255,255,255,0.08)',
              borderRadius:24, padding:40, maxWidth:500, width:'90%',
              backdropFilter:'blur(24px)',
            }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:32 }}>
              <h3 style={{ fontFamily:'var(--font-heading)', fontWeight:700, fontSize:24, color:'#fff' }}>Send a Brief</h3>
              <button onClick={() => setModalOpen(false)} style={{ color:'rgba(255,255,255,0.4)', fontSize:24, lineHeight:1 }}>✕</button>
            </div>
            {['Name','Email'].map(f => (
              <input key={f} placeholder={f} style={{
                width:'100%', padding:'12px 16px', marginBottom:12, borderRadius:12,
                background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.08)',
                color:'#fff', fontFamily:'var(--font-body)', fontSize:14, outline:'none',
              }} />
            ))}
            <select style={{
              width:'100%', padding:'12px 16px', marginBottom:12, borderRadius:12,
              background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.08)',
              color:'rgba(255,255,255,0.6)', fontFamily:'var(--font-body)', fontSize:14, outline:'none',
            }}>
              <option>Service Type</option>
              <option>Website Development</option>
              <option>Discord Bot</option>
              <option>Web3 / Blockchain</option>
              <option>UI/UX Design</option>
              <option>API Automation</option>
              <option>Custom Software</option>
            </select>
            <textarea placeholder="Tell us about your project..." rows={4} style={{
              width:'100%', padding:'12px 16px', marginBottom:20, borderRadius:12,
              background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.08)',
              color:'#fff', fontFamily:'var(--font-body)', fontSize:14, outline:'none', resize:'vertical',
            }} />
            <button className="btn-primary" style={{ width:'100%', justifyContent:'center' }}>Submit Brief</button>
          </motion.div>
        </div>
      )}
    </>
  );
}
