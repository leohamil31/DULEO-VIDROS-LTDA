import type { CSSProperties } from 'react';
import type { Produto } from '../produtos';
import { contatoHref, escolherProduto, type PageId } from '../lib/routes';

/**
 * Cartão de produto: o cartão inteiro é o link para o orçamento (já com o produto escolhido).
 * No computador a chamada aparece no hover; no celular fica sempre visível.
 */
export function ProductCard({ p, page, index }: { p: Produto; page: PageId; index: number }) {
  const naHome = page === 'home';
  return (
    <li data-reveal style={{ '--d': `${(index % 4) * 70}ms` } as CSSProperties}>
      <a
        href={naHome ? '#contato' : contatoHref(page, p.id)}
        onClick={naHome ? () => escolherProduto(p.id) : undefined}
        aria-label={`${p.nome}: pedir orçamento`}
        className="card-lift ripple group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.025] p-2"
      >
        <div className="card-foto relative aspect-[3/2] overflow-hidden rounded-xl bg-ink-700">
          <picture>
            <source type="image/webp" srcSet={`img/produtos/${p.id}-480.webp 480w, img/produtos/${p.id}.webp 800w`}
              sizes="(min-width: 1536px) 22vw, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" />
            <img src={`img/produtos/${p.id}.jpg`} alt="" width={800} height={533} loading="lazy" decoding="async"
              className="size-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.05]" />
          </picture>
        </div>
        <div className="flex flex-1 flex-col gap-1.5 px-3 pb-3 pt-4">
          <h3 className="font-display text-lg font-semibold text-snow">{p.nome}</h3>
          <p className="text-sm leading-relaxed text-mist">{p.desc}</p>
          <span className="mt-auto pt-3 text-sm font-semibold text-brand-300 transition duration-400 ease-out-expo lg:translate-y-1 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-visible:translate-y-0 lg:group-focus-visible:opacity-100">
            Pedir orçamento
          </span>
        </div>
      </a>
    </li>
  );
}

export function ProductGrid({ itens, page }: { itens: Produto[]; page: PageId }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
      {itens.map((p, i) => <ProductCard key={p.id} p={p} page={page} index={i} />)}
    </ul>
  );
}
