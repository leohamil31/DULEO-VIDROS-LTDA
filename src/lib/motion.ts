import { useEffect } from 'react';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Revela [data-reveal] e títulos [data-reveal-split] ao entrar na tela. Um único observer para a página toda. */
export function useRevealOnScroll() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in), [data-reveal-split]:not(.is-in)');
    if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/**
 * Links internos (#contato, #produtos...) rolam até a seção sem gravar o # no endereço.
 * Assim, ao recarregar ou compartilhar o link, o site abre no topo.
 */
export function useAncorasLimpas() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
      const id = a?.getAttribute('href')?.slice(1);
      const alvo = id ? document.getElementById(id) : null;
      if (!alvo) return;
      e.preventDefault();
      alvo.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
      if (alvo.tabIndex >= 0 || alvo.hasAttribute('tabindex')) alvo.focus({ preventScroll: true }); // ex.: "Pular para o conteúdo"
      if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    };
    document.addEventListener('click', onClick);
    // Chegou por um link com #secao (ex.: "Pedir orçamento" de outra página): depois de posicionar, limpa o endereço.
    if (location.hash || location.search) {
      const t = window.setTimeout(() => history.replaceState(null, '', location.pathname), 1500);
      return () => { document.removeEventListener('click', onClick); window.clearTimeout(t); };
    }
    return () => document.removeEventListener('click', onClick);
  }, []);
}

/**
 * Efeito ao clicar/tocar: uma onda sai do ponto do toque em botões e cartões (.ripple).
 * Um único listener para a página; a onda se remove sozinha. Desligado com "reduzir movimento".
 */
export function useOndaAoClicar() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const onDown = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>('.ripple');
      if (!el || (el as HTMLButtonElement).disabled) return;
      const r = el.getBoundingClientRect();
      const d = Math.hypot(r.width, r.height) * 2;
      const onda = document.createElement('span');
      onda.className = 'ripple-onda';
      onda.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
      el.appendChild(onda);
      onda.addEventListener('animationend', () => onda.remove(), { once: true });
    };
    document.addEventListener('pointerdown', onDown, { passive: true });
    return () => document.removeEventListener('pointerdown', onDown);
  }, []);
}
