import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const [label, setLabel] = useState('');
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    // Disable on mobile
    if (window.innerWidth < 768) return;

    const move = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
    };

    const handleOver = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest('a, button, [data-cursor]');
      if (el) {
        setExpanded(true);
        const cursorLabel = el.getAttribute('data-cursor') || 
          (el.tagName === 'A' ? 'VIEW' : 'CLICK');
        setLabel(cursorLabel);
      }
    };

    const handleOut = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest('a, button, [data-cursor]');
      if (el) {
        setExpanded(false);
        setLabel('');
      }
    };

    const animate = () => {
      const factor = 0.12;
      pos.current.x += (target.current.x - pos.current.x) * factor;
      pos.current.y += (target.current.y - pos.current.y) * factor;
      
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%)`;
      }
      requestAnimationFrame(animate);
    };

    document.addEventListener('mousemove', move);
    document.addEventListener('mouseover', handleOver);
    document.addEventListener('mouseout', handleOut);
    const raf = requestAnimationFrame(animate);

    // Hide default cursor
    document.body.style.cursor = 'none';
    const style = document.createElement('style');
    style.textContent = 'a, button, [data-cursor] { cursor: none !important; }';
    document.head.appendChild(style);

    return () => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseout', handleOut);
      cancelAnimationFrame(raf);
      document.body.style.cursor = '';
      style.remove();
    };
  }, []);

  // Don't render on mobile
  if (typeof window !== 'undefined' && window.innerWidth < 768) return null;

  return (
    <div
      ref={cursorRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 99999,
        pointerEvents: 'none',
        width: expanded ? 52 : 18,
        height: expanded ? 52 : 18,
        borderRadius: '50%',
        background: expanded ? 'transparent' : 'rgba(43, 127, 255, 0.7)',
        border: expanded ? '2px solid rgba(43, 127, 255, 0.8)' : 'none',
        transition: 'width 0.3s cubic-bezier(0.22, 1, 0.36, 1), height 0.3s cubic-bezier(0.22, 1, 0.36, 1), background 0.3s ease, border 0.3s ease',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        mixBlendMode: 'difference',
      }}
    >
      {label && (
        <span
          ref={labelRef}
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 8,
            fontWeight: 500,
            color: '#fff',
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            opacity: expanded ? 1 : 0,
            transition: 'opacity 0.2s',
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
}
