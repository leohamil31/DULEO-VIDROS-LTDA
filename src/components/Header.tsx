import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { HREF, contatoHref, type PageId } from '../lib/routes';
import { Button } from './Button';
import { Icon } from './Icon';

export function Logo() {
  return (
    <span className="inline-flex items-center gap-3">
      <picture>
        <source srcSet="img/logo-mark.webp" type="image/webp" />
        <img src="img/logo-mark.png" alt="" width={52} height={37} className="h-8 w-auto sm:h-9" />
      </picture>
      <b className="font-display text-lg font-bold tracking-[0.08em] text-brand-400 sm:text-xl">
        DULEO<span className="ml-1 font-light text-mist">VIDROS</span>
      </b>
    </span>
  );
}

// Um caminho para cada destino: "Pedir orçamento" é o único atalho para o contato.
const LINKS = [['home', 'Início'], ['produtos', 'Produtos'], ['sobre', 'Sobre nós']] as const;

export function Header({ page }: { page: PageId }) {
  const [scrolled, setScrolled] = useState(false);
  const [oculto, setOculto] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const painelRef = useRef<HTMLDivElement>(null);

  // Some ao rolar para baixo (mais espaço para o conteúdo) e volta ao rolar para cima.
  useEffect(() => {
    let f = 0, ultimo = window.scrollY;
    const onScroll = () => {
      if (f) return;
      f = requestAnimationFrame(() => {
        f = 0;
        const y = window.scrollY;
        setScrolled(y > 8);
        if (Math.abs(y - ultimo) > 6) { setOculto(y > ultimo && y > 320); ultimo = y; }
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(f); };
  }, []);

  // Menu móvel: trava a rolagem do fundo, foca o 1º link e devolve o foco ao botão ao fechar.
  useEffect(() => {
    if (!menuAberto) return;
    const html = document.documentElement;
    html.style.overflow = 'hidden';
    painelRef.current?.querySelector<HTMLElement>('a,button')?.focus();
    const onKey = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') fecharMenu(); };
    document.addEventListener('keydown', onKey);
    return () => { html.style.overflow = ''; document.removeEventListener('keydown', onKey); };
  }, [menuAberto]);

  const fecharMenu = () => { setMenuAberto(false); burgerRef.current?.focus(); };

  // Mantém o Tab dentro do painel móvel aberto.
  const prenderFoco = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Tab' || !painelRef.current) return;
    const itens = [...painelRef.current.querySelectorAll<HTMLElement>('a,button'), burgerRef.current!];
    const i = itens.indexOf(document.activeElement as HTMLElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); itens[itens.length - 1].focus(); }
    else if (!e.shiftKey && i === itens.length - 1) { e.preventDefault(); itens[0].focus(); }
  };

  const atual = (p: PageId) => (page === p ? 'page' : undefined);
  const linkCls = 'relative rounded-lg px-3.5 py-2 text-[0.92rem] font-medium text-silver transition-colors hover:text-snow aria-[current=page]:text-brand-300';

  return (
    <header
      data-oculto={oculto && !menuAberto ? '' : undefined}
      className={`header-auto fixed inset-x-0 top-0 z-50 ${
        scrolled || menuAberto ? 'border-b border-white/[0.06] bg-ink-900/75 shadow-[0_10px_40px_-20px_rgb(0_0_0/.8)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="container-x flex h-16 items-center gap-4 sm:h-18">
        <a href={HREF.home} className="mr-auto rounded-lg" aria-label="Duleo Vidros, página inicial">
          <Logo />
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          {LINKS.map(([p, label]) => (
            <a key={p} href={HREF[p]} className={linkCls} aria-current={atual(p)}>{label}</a>
          ))}
        </nav>

        <div className="hidden sm:block">
          <Button href={contatoHref(page)}>Pedir orçamento</Button>
        </div>

        <button
          ref={burgerRef}
          type="button"
          className="grid size-11 place-items-center rounded-xl text-snow transition-colors hover:bg-white/5 lg:hidden"
          aria-expanded={menuAberto}
          aria-controls="menu-movel"
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => (menuAberto ? fecharMenu() : setMenuAberto(true))}
        >
          <Icon name={menuAberto ? 'x' : 'menu'} size={24} />
        </button>
      </div>

      <div
        id="menu-movel"
        ref={painelRef}
        onKeyDown={prenderFoco}
        hidden={!menuAberto}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/[0.06] lg:hidden"
      >
        <nav aria-label="Menu" className="container-x flex flex-col gap-1 py-8">
          {LINKS.map(([p, label], i) => (
            <a key={p} href={HREF[p]} aria-current={atual(p)} style={{ animationDelay: `${i * 60}ms` }}
              className="anim-rise rounded-xl px-3 py-3 font-display text-3xl font-semibold text-snow aria-[current=page]:text-brand-300">
              {label}
            </a>
          ))}
          <a href={contatoHref(page)} onClick={() => setMenuAberto(false)} style={{ animationDelay: '200ms' }}
            className="btn btn-primario anim-rise mt-6 inline-flex min-h-13 items-center justify-center ripple rounded-xl bg-brand-500 px-6 font-semibold text-brand-950">
            Pedir orçamento
          </a>
        </nav>
      </div>
    </header>
  );
}
