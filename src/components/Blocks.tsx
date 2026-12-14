import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { waLink } from '../config';
import { contatoHref, type PageId } from '../lib/routes';
import { Button } from './Button';
import { Icon } from './Icon';
import { SplitTitle } from './Motion';

export const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-brand-400">
      <span className="linha-desenha h-px w-6 bg-brand-400/70" aria-hidden="true" />{children}
    </p>
  );
}

const TITULO = 'text-balance font-display text-3xl font-semibold tracking-tight text-snow sm:text-4xl lg:text-5xl';

/** Cabeçalho de seção: o título sobe palavra por palavra; o texto de apoio aparece logo depois. */
export function SectionHead({ eyebrow, titulo, id, children, className = 'mb-12' }: {
  eyebrow?: string; titulo: string; id?: string; children?: ReactNode; className?: string;
}) {
  return (
    <header className={`max-w-2xl ${className}`}>
      {eyebrow && <div data-reveal><Eyebrow>{eyebrow}</Eyebrow></div>}
      <SplitTitle id={id} partes={[titulo]} className={TITULO} />
      {children && <p data-reveal style={delay(180)} className="mt-4 text-pretty text-base leading-relaxed text-mist sm:text-lg">{children}</p>}
    </header>
  );
}

/** Chamada final das páginas internas. Só uma ação: o WhatsApp já fica sempre no botão flutuante. */
export function CtaBand({ page, titulo, texto }: { page: PageId; titulo: string; texto: string }) {
  return (
    <section aria-label="Pedir orçamento" className="container-x py-20 sm:py-24">
      <div data-reveal className="aurora relative overflow-hidden rounded-[2rem] border border-white/[0.08] px-6 py-14 sm:px-12 sm:py-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <SplitTitle partes={[titulo]} className="text-balance font-display text-3xl font-semibold tracking-tight text-snow sm:text-5xl" />
            <p className="mt-4 max-w-lg text-mist">{texto}</p>
          </div>
          <Button href={contatoHref(page)} tamanho="lg" className="self-start lg:self-auto">Pedir orçamento</Button>
        </div>
      </div>
    </section>
  );
}

export function PageBanner({ eyebrow, titulo, children }: { eyebrow: string; titulo: string; children?: ReactNode }) {
  return (
    <section className="hero-intro relative overflow-hidden pb-14 pt-32 sm:pb-20 sm:pt-40">
      <div className="aurora pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="container-x relative">
        <div className="anim-rise [animation-delay:var(--intro,0s)]"><Eyebrow>{eyebrow}</Eyebrow></div>
        <SplitTitle as="h1" aoCarregar atraso={80} partes={[titulo]}
          className="max-w-3xl text-balance font-display text-4xl font-semibold tracking-tight text-snow sm:text-6xl" />
        {children && <p className="anim-rise mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-mist [animation-delay:calc(var(--intro,0s)+350ms)]">{children}</p>}
      </div>
    </section>
  );
}

/**
 * Botão flutuante do WhatsApp. Some quando a seção de contato ou o rodapé estão na tela,
 * onde o WhatsApp já aparece, para não repetir a mesma ação duas vezes.
 */
export function WhatsAppFab() {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const el = ref.current;
    const alvos = [document.getElementById('contato'), document.querySelector('footer')].filter((n): n is HTMLElement => !!n);
    if (!el || !alvos.length || !('IntersectionObserver' in window)) return;
    const visiveis = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visiveis.add(e.target) : visiveis.delete(e.target)));
      el.toggleAttribute('data-oculto', visiveis.size > 0);
    }, { threshold: 0.15 });
    alvos.forEach((a) => io.observe(a));
    return () => io.disconnect();
  }, []);
  return (
    <a ref={ref} href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp (abre em nova aba)"
      className="wa-fab fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-wa text-white shadow-[0_12px_30px_-8px_rgb(37_211_102/.55)] sm:bottom-6 sm:right-6">
      <Icon name="whatsapp" size={30} />
    </a>
  );
}
