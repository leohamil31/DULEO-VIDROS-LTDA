import { useEffect, useRef, type CSSProperties, type ElementType } from 'react';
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

/**
 * Faixa com os nomes dos produtos correndo em loop contínuo (duas cópias lado a lado, desliza 50%).
 * Antes ela só andava com a rolagem: parada, no celular, parecia um texto gigante cortado.
 * Decorativa (os produtos estão na lista logo abaixo). Pausa no hover; com "reduzir movimento" fica parada.
 */
export function Marquee({ itens }: { itens: string[] }) {
  const faixa = (copia: number) => (
    <div className="marquee-faixa">
      {itens.map((t, i) => (
        <span key={`${copia}-${i}`} className="marquee-item">
          {i % 2 ? <b>{t}</b> : t}<span className="marquee-ponto" />
        </span>
      ))}
    </div>
  );
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-trilho">{faixa(0)}{faixa(1)}</div>
    </div>
  );
}

/** Número que conta de 0 até o valor quando aparece na tela. O HTML já vem com o valor final (SEO e sem JS). */
export function CountUp({ valor, sufixo = '', duracao = 1400 }: { valor: number; sufixo?: string; duracao?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !('IntersectionObserver' in window)) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // já visível ao abrir: não "volta" para 0
    el.textContent = `0${sufixo}`;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const passo = (agora: number) => {
        const t = Math.min(1, (agora - t0) / duracao);
        const eased = 1 - Math.pow(1 - t, 4);
        el.textContent = `${Math.round(valor * eased)}${sufixo}`;
        if (t < 1) raf = requestAnimationFrame(passo);
      };
      raf = requestAnimationFrame(passo);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [valor, sufixo, duracao]);
  return <span ref={ref} className="tabular-nums">{valor}{sufixo}</span>;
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
    // Ao voltar a ficar visível (ex.: subir rápido até o topo), reposiciona na hora: antes a foto ficava deslocada.
    const io = new IntersectionObserver(([e]) => { visivel = e.isIntersecting; if (visivel) { cancelAnimationFrame(f); paint(); } });
    io.observe(el.closest('section') ?? el.parentElement ?? el);
    window.addEventListener('scroll', onScroll, { passive: true });
    paint();
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); cancelAnimationFrame(f); };
  }, [fator]);
  return ref;
}
