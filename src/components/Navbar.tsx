import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.getAttribute('data-theme') === 'dark');
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const next = isDark ? 'light' : 'dark';
    if (next === 'light') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('q-dev-theme', next);
    setIsDark(!isDark);
  };

  return (
    <>
      <motion.nav style={{ position:'fixed',top:24,left:'50%',x:'-50%',zIndex:50,display:'none' }}
        className="nav-desktop"
        initial={{y:-100,opacity:0}} animate={{y:0,opacity:1}}
        transition={{delay:0.3,duration:0.8,ease:[0.22,1,0.36,1]}}>
        <motion.div layout transition={{type:'spring',stiffness:200,damping:28}} style={{
          display:'flex',alignItems:'center',gap:6,padding:'8px 10px',
          background:'var(--nav-bg)',backdropFilter:'blur(24px) saturate(180%)',
          WebkitBackdropFilter:'blur(24px) saturate(180%)',
          border:'1px solid var(--nav-border)',borderRadius:999,
          boxShadow:scrolled?'0 8px 40px rgba(43,127,255,0.15)':'var(--nav-shadow)',
        }}>
          <a href="#" style={{display:'flex',alignItems:'center',gap:10,padding:'4px 12px'}}>
            <div style={{width:32,height:32,borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:800,color:'#fff',fontSize:14,background:'linear-gradient(135deg,#2B7FFF,#0040BB)',boxShadow:'0 2px 8px rgba(43,127,255,0.3)'}}>Q</div>
            <span style={{fontFamily:'var(--font-heading)',fontWeight:700,fontSize:14,color:'var(--text)',letterSpacing:'-0.02em'}}>Q-DEV</span>
          </a>

          <AnimatePresence mode="wait">
            {!isOpen?(
              <motion.button key="dots" onClick={()=>setIsOpen(true)} style={{width:32,height:32,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',background:'rgba(43,127,255,0.08)',color:'var(--primary)'}} whileHover={{scale:1.1}} whileTap={{scale:0.95}} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><circle cx="3" cy="8" r="1.5"/><circle cx="8" cy="8" r="1.5"/><circle cx="13" cy="8" r="1.5"/></svg>
              </motion.button>
            ):(
              <motion.div key="links" style={{display:'flex',alignItems:'center',gap:2,overflow:'hidden'}} initial={{opacity:0,width:0}} animate={{opacity:1,width:'auto'}} exit={{opacity:0,width:0}} transition={{type:'spring',stiffness:200,damping:28}}>
                {navLinks.map(l=><NavLink key={l.label} {...l} onClick={()=>setIsOpen(false)}/>)}
                <button onClick={()=>setIsOpen(false)} style={{width:28,height:28,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',background:'rgba(43,127,255,0.08)',color:'var(--text-2)',marginLeft:4}}>
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M1 1L11 11M11 1L1 11" stroke="currentColor" strokeWidth="1.5"/></svg>
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button onClick={toggleTheme} style={{width:32,height:32,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',background:'rgba(43,127,255,0.08)',color:'var(--primary)'}} whileHover={{scale:1.1,rotate:15}} whileTap={{scale:0.9,rotate:-15}}>
            {isDark?(<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>):(<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>)}
          </motion.button>

          <motion.a href="#contact" style={{display:'flex',alignItems:'center',gap:6,padding:'8px 20px',color:'#fff',fontFamily:'var(--font-heading)',fontWeight:700,fontSize:13,background:'#2B7FFF',borderRadius:999,boxShadow:'0 2px 12px rgba(43,127,255,0.3)'}} whileHover={{scale:1.05}} whileTap={{scale:0.97}}>
            Get Started <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17L17 7M17 7H7M17 7v10"/></svg>
          </motion.a>
        </motion.div>
      </motion.nav>

      {/* Mobile */}
      <nav className="mobile-nav" style={{position:'fixed',bottom:0,left:0,right:0,zIndex:50,background:'var(--nav-bg)',backdropFilter:'blur(20px)',borderTop:'1px solid var(--border)',paddingBottom:'env(safe-area-inset-bottom,0px)',display:'none'}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-around',padding:'8px 4px'}}>
          {[
            { 
              icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>, 
              label: 'Home', href: '#hero' 
            },
            { 
              icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>, 
              label: 'Services', href: '#services' 
            },
            { 
              icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg>, 
              label: 'Work', href: '#work' 
            },
            { 
              icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>, 
              label: 'FAQ', href: '#faq' 
            },
            { 
              icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>, 
              label: 'Contact', href: '#contact' 
            },
          ].map(i=>(
            <a key={i.label} href={i.href} style={{display:'flex',flexDirection:'column',alignItems:'center',gap:4,color:'var(--text-2)',fontSize:10,fontFamily:'var(--font-body)',padding:'6px 8px',borderRadius:12}}>
              <span style={{display:'flex',alignItems:'center',justifyContent:'center'}}>{i.icon}</span><span>{i.label}</span>
            </a>
          ))}
        </div>
      </nav>
      <style>{`@media(min-width:768px){.nav-desktop{display:flex!important}}@media(max-width:767px){.mobile-nav{display:block!important}}`}</style>
    </>
  );
}

function NavLink({label,href,onClick}:{label:string;href:string;onClick:()=>void}){
  const [h,setH]=useState(false);
  return(
    <motion.a href={href} onClick={onClick} onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}
      style={{position:'relative',padding:'6px 12px',fontSize:13,fontFamily:'var(--font-heading)',fontWeight:600,color:h?'var(--primary)':'var(--text-2)',borderRadius:999,display:'flex',alignItems:'center',height:32,transition:'color 0.2s',overflow:'hidden'}}>
      <span style={{overflow:'hidden',display:'block',lineHeight:'18px',height:18,position:'relative'}}>
        <motion.span style={{display:'block'}} animate={{y:h?-18:0}} transition={{type:'spring',stiffness:300,damping:30}}>{label}</motion.span>
        <motion.span style={{display:'block',color:'#2B7FFF',fontWeight:700}} animate={{y:h?-18:0}} transition={{type:'spring',stiffness:300,damping:30}}>{label}</motion.span>
      </span>
    </motion.a>
  );
}
