import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react';
import { prefersReducedMotion } from '../lib/motion';

type Parte = string | { destaque: string };

/**
 * Título que aparece palavra por palavra, subindo por trás de uma máscara.
 * `aoCarregar`: anima assim que a página abre (hero); sem ele, anima ao entrar na tela.
 * Leitores de tela recebem o texto inteiro (aria-label); as palavras soltas ficam ocultas para eles.
 */
export function SplitTitle({ as: Tag = 'h2', partes, className = '', id, aoCarregar = false, atraso = 0 }: {
  as?: ElementType; partes: Parte[]; className?: string; id?: string; aoCarregar?: boolean; atraso?: number;
}) {
  const texto = partes.map((p) => (typeof p === 'string' ? p : p.destaque)).join('');
  let wi = 0;
  return (
    <Tag id={id} aria-label={texto} data-reveal-split={aoCarregar ? undefined : ''}
      className={`split ${aoCarregar ? 'anim-load' : ''} ${className}`} style={{ '--d': `${atraso}ms` } as CSSProperties}>
      {partes.map((p, pi) => {
        const destaque = typeof p !== 'string';
        const palavras = (destaque ? p.destaque : p).split(/(\s+)/);
        return palavras.map((w, i) => {
          if (!w) return null;
          if (/^\s+$/.test(w)) return ' ';
          const idx = wi++;
          return (
            <span key={`${pi}-${i}`} className="w" aria-hidden="true">
              <span className={destaque ? 'text-shine' : undefined} style={{ '--wi': idx } as CSSProperties}>{w}</span>
            </span>
          );
        });
      })}
    </Tag>
  );
}

/** Faixa de texto grande que corre para o lado conforme a página rola (só enquanto está visível). */
export function SidewaysText({ children, velocidade = 0.35 }: { children: ReactNode; velocidade?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let f = 0, visivel = false;
    const paint = () => {
      f = 0;
      const r = el.getBoundingClientRect();
      const progresso = (window.innerHeight - r.top) * velocidade; // começa a andar quando entra pela base da tela
      el.style.setProperty('--x', `${(-progresso).toFixed(1)}px`);
    };
    const onScroll = () => { if (visivel && !f) f = requestAnimationFrame(paint); };
    const io = new IntersectionObserver(([e]) => { visivel = e.isIntersecting; if (visivel) onScroll(); });
    io.observe(el);
    window.addEventListener('scroll', onScroll, { passive: true });
    paint();
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); cancelAnimationFrame(f); };
  }, [velocidade]);
  return (
    <div aria-hidden="true" className="overflow-hidden py-6 sm:py-10">
      <div ref={ref} className="marquee-text pl-[6vw]">{children}</div>
    </div>
  );
}

/** Parallax sutil da foto do topo: move só enquanto a seção está na tela. */
export function useParallax<T extends HTMLElement>(fator = 0.18) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let f = 0, visivel = true;
    const paint = () => { f = 0; el.style.transform = `translate3d(0, ${(window.scrollY * fator).toFixed(1)}px, 0) scale(1.08)`; };
    const onScroll = () => { if (visivel && !f) f = requestAnimationFrame(paint); };
    const io = new IntersectionObserver(([e]) => { visivel = e.isIntersecting; });
    io.observe(el.parentElement ?? el);
    window.addEventListener('scroll', onScroll, { passive: true });
    paint();
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); cancelAnimationFrame(f); };
  }, [fator]);
  return ref;
}
