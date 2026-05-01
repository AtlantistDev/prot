import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  { q:'What services does Q-Developments offer?', a:'We offer Website Development, Discord Bot Development, Web3 & Blockchain solutions, UI/UX Design, API Automation, and Custom Software — covering the full spectrum of digital product engineering.' },
  { q:'How long does a typical project take?', a:'Timelines vary by scope. A Discord bot takes 1–3 weeks, a full web app 4–8 weeks, and Web3 projects 6–12 weeks. We scope everything in our Discovery phase.' },
  { q:'Do you work with international clients?', a:'Absolutely. We work with clients globally across all timezones. Communication happens via Discord, email, and scheduled standups.' },
  { q:'What Discord bot features can you build?', a:'Moderation, economy systems, ticket systems, custom commands, music bots, role management, analytics dashboards, and custom integrations with external APIs.' },
  { q:'Which blockchain networks do you support?', a:'Ethereum, Polygon, BSC, Arbitrum, Optimism, and Solana. We work with Solidity and Rust for smart contract development.' },
  { q:'How do I start a project?', a:'Click "Start a Project" or join our Discord. We\'ll schedule a discovery call, scope the project, and send you a proposal within 48 hours.' },
  { q:'Do you offer post-launch maintenance?', a:'Yes. Every project includes a 30-day post-launch guarantee. Extended maintenance plans are available on a monthly retainer basis.' },
  { q:'What\'s your pricing structure?', a:'We offer project-based pricing with clear milestones. No hourly billing surprises. Budgets typically range from $2K–$50K depending on scope.' },
  { q:'Do you sign NDAs / work agreements?', a:'Yes. We sign NDAs and service agreements before any project begins. Your intellectual property is fully protected.' },
  { q:'Can I see past projects before hiring?', a:'Of course! Browse our portfolio section above, or request a detailed case study during our discovery call.' },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="section-gap" style={{ background:'var(--surface-1)' }}>
      <div className="container-main">
        <div className="faq-layout" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:64, alignItems:'start' }}>
          {/* Left — sticky headline */}
          <div style={{ position:'sticky', top:120 }}>
            <div className="eyebrow reveal">FAQ</div>
            <h2 className="reveal" style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'clamp(40px,5vw,72px)', color:'var(--text)', lineHeight:1.05, letterSpacing:'-0.04em', marginBottom:24 }}>
              Got<br/>Questions?
            </h2>
            <p className="reveal" style={{ fontFamily:'var(--font-body)', fontSize:16, color:'var(--text-2)', marginBottom:32, maxWidth:360 }}>
              Can't find what you're looking for? Message us on Discord.
            </p>
            <a href="#contact" className="btn-ghost reveal" style={{ display:'inline-flex' }}>
              Join Discord
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H7M17 7v10"/></svg>
            </a>
          </div>

          {/* Right — accordion */}
          <div className="stagger">
            {faqs.map((faq, i) => (
              <div key={i} className="reveal" style={{ borderBottom:'1px solid var(--border)' }}>
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  style={{
                    width:'100%', display:'flex', justifyContent:'space-between', alignItems:'center',
                    padding:'20px 0', textAlign:'left', cursor:'pointer',
                    fontFamily:'var(--font-heading)', fontWeight:600, fontSize:16,
                    color: open === i ? 'var(--text)' : 'var(--text-2)',
                    transition:'color 0.2s',
                  }}
                >
                  <span>{faq.q}</span>
                  <motion.span
                    animate={{ rotate: open === i ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    style={{ fontSize:20, color:'var(--primary)', flexShrink:0, marginLeft:16, lineHeight:1 }}
                  >+</motion.span>
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height:0, opacity:0 }}
                      animate={{ height:'auto', opacity:1 }}
                      exit={{ height:0, opacity:0 }}
                      transition={{ duration:0.4, ease:[0.22,1,0.36,1] }}
                      style={{ overflow:'hidden' }}
                    >
                      <div style={{
                        padding:'0 0 20px 16px',
                        borderLeft:'4px solid #2B7FFF',
                        marginLeft:0,
                        background:'rgba(43,127,255,0.03)',
                        borderRadius:'0 8px 8px 0',
                        paddingLeft:20,
                        paddingTop:4,
                      }}>
                        <p style={{ fontFamily:'var(--font-body)', fontSize:15, color:'var(--text-2)', lineHeight:1.7 }}>{faq.a}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:768px){.faq-layout{grid-template-columns:1fr!important}}
      `}</style>
    </section>
  );
}
