import type { CSSProperties } from 'react';
import { SITE, enderecoCompleto, waLink } from '../config';
import { PRODUTOS } from '../produtos';
import { Eyebrow, SectionHead, delay } from '../components/Blocks';
import { Button } from '../components/Button';
import { Icon, type IconName } from '../components/Icon';
import { MapEmbed } from '../components/MapEmbed';
import { CountUp, Marquee, SplitTitle, useParallax } from '../components/Motion';
import { ProductGrid } from '../components/ProductCard';
import { QuoteForm } from '../components/QuoteForm';
import { HREF } from '../lib/routes';

function Hero() {
  const foto = useParallax<HTMLDivElement>(0.16);
  return (
    <section aria-labelledby="hero-titulo" className="hero-intro relative isolate flex min-h-[100svh] items-end overflow-hidden pb-16 pt-28 sm:items-center sm:pb-24">
      <div className="hero-fade absolute inset-0 -z-20" aria-hidden="true">
        <div ref={foto} className="size-full will-change-transform">
        <picture>
          <source srcSet="img/hero.webp" type="image/webp" />
          <img src="img/hero.jpg" alt="" width={720} height={1280} fetchPriority="high" decoding="async" className="hero-foto size-full object-cover object-[center_40%] opacity-55" />
        </picture>
        </div>
      </div>
      {/* Foto e escurecimento somem juntos em direção à base: sem degrau entre o topo e a próxima seção. */}
      <div className="hero-fade absolute inset-0 -z-10 bg-linear-to-r from-ink-950 via-ink-950/80 to-ink-950/30" aria-hidden="true" />
      <div className="hero-reflexo absolute inset-0 -z-10" aria-hidden="true" />

      <div className="container-x">
        <div className="max-w-3xl 3xl:max-w-5xl">
          <div className="anim-rise [animation-delay:var(--intro,0s)]"><Eyebrow>Desde {SITE.fundacao} · Curitiba e região</Eyebrow></div>
          <SplitTitle as="h1" id="hero-titulo" aoCarregar atraso={120}
            partes={['Especialistas em vidros e ', { destaque: 'esquadrias de alumínio' }]}
            className="text-balance font-display text-[2.3rem] font-semibold leading-[1.06] tracking-tight text-snow sm:text-6xl lg:text-7xl 3xl:text-8xl" />
          <p className="anim-rise mt-6 max-w-xl text-pretty text-lg leading-relaxed text-silver [animation-delay:calc(var(--intro,0s)+520ms)]">
            Sofisticação que transparece, durabilidade que permanece. Fabricamos, instalamos e damos garantia em tudo o que entregamos.
          </p>
          <div className="anim-rise mt-9 flex flex-col gap-3 [animation-delay:calc(var(--intro,0s)+620ms)] sm:flex-row">
            <Button href="#contato" tamanho="lg">Pedir orçamento</Button>
            <Button href="#produtos" variante="vidro" tamanho="lg">Ver produtos</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

const ANOS = new Date().getFullYear() - Number(SITE.fundacao);

/** Faixa de números logo abaixo do topo; os valores contam ao aparecer. */
function Numeros() {
  const itens = [
    { valor: ANOS, sufixo: '', rotulo: 'anos fabricando sob medida' },
    { valor: PRODUTOS.length, sufixo: '', rotulo: 'linhas de produtos' },
    { valor: 100, sufixo: '%', rotulo: 'fabricação própria' },
  ];
  return (
    <section aria-label="A Duleo em números" className="container-x relative z-10 -mt-8 sm:-mt-12">
      <ul className="glass grid grid-cols-3 divide-x divide-white/[0.08] rounded-3xl py-5 sm:py-7">
        {itens.map((n, i) => (
          <li key={n.rotulo} data-reveal style={delay(i * 110)} className="px-2 text-center sm:px-6">
            <p className="font-display text-3xl font-semibold tracking-tight text-snow sm:text-5xl"><CountUp valor={n.valor} sufixo={n.sufixo} /></p>
            <p className="mt-1 text-[0.72rem] leading-snug text-mist sm:text-sm">{n.rotulo}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

const ETAPAS: { icon: IconName; titulo: string; texto: string }[] = [
  { icon: 'ruler', titulo: 'Medição no local, sem custo', texto: 'Vamos até a obra, tiramos as medidas e combinamos linha, cor e modelo com você.' },
  { icon: 'factory', titulo: 'Fabricação própria', texto: 'Produzimos na nossa fábrica, com controle de qualidade e prazo do início ao fim.' },
  { icon: 'wrench', titulo: 'Instalação', texto: 'Equipe treinada instala, confere cada abertura e entrega a obra limpa.' },
  { icon: 'shield', titulo: 'Garantia e pós-venda', texto: 'Continuamos com você depois da entrega, com suporte e garantia.' },
];

function ComoTrabalhamos() {
  return (
    <section aria-labelledby="etapas-titulo" className="container-x grid gap-10 py-24 sm:py-32 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <SectionHead id="etapas-titulo" eyebrow="Como trabalhamos" titulo="Do orçamento à entrega, com a mesma equipe" className="mb-6">
          Você fala com quem mede, fabrica e instala. Sem intermediários e sem surpresa no prazo.
        </SectionHead>
        <a data-reveal style={delay(260)} href={HREF.sobre} className="inline-flex font-semibold text-brand-300 underline-offset-4 transition-colors hover:text-brand-400 hover:underline">
          Conheça a Duleo Vidros
        </a>
      </div>
      {/* Cartões empilhados: cada etapa gruda no topo e a próxima desliza por cima. */}
      <ol className="grid gap-5">
        {ETAPAS.map((e, i) => (
          <li key={e.titulo} className="stack-card" style={{ '--i': i } as CSSProperties}>
            <div className="rounded-3xl border border-white/[0.08] bg-ink-700 p-7 shadow-[0_-20px_50px_-30px_rgb(0_0_0/.9)] sm:p-9">
              <div className="flex items-center justify-between gap-4">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-500/15 text-brand-300 ring-1 ring-brand-400/20"><Icon name={e.icon} size={22} /></span>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mist">Etapa {i + 1} de {ETAPAS.length}</span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold text-snow sm:text-3xl">{e.titulo}</h3>
              <p className="mt-2 max-w-md leading-relaxed text-mist">{e.texto}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

const BENEFICIOS: { icon: IconName; titulo: string; texto: string }[] = [
  { icon: 'shield', titulo: 'Resiste ao tempo', texto: 'Não enferruja e aguenta chuva, sol, umidade e maresia.' },
  { icon: 'palette', titulo: 'Cores e acabamentos', texto: 'Preto, branco, natural fosco, amadeirado e outros.' },
  { icon: 'droplet', titulo: 'Pouca manutenção', texto: 'Limpa fácil e dispensa pintura periódica.' },
  { icon: 'thermo', titulo: 'Conforto térmico e acústico', texto: 'Modelos com melhor vedação contra calor e ruído.' },
];
const APLICACOES: { icon: IconName; titulo: string }[] = [
  { icon: 'home', titulo: 'Residências' },
  { icon: 'building', titulo: 'Lojas e escritórios' },
  { icon: 'waves', titulo: 'Litoral' },
  { icon: 'gem', titulo: 'Alto padrão' },
];

function PorQueAluminio() {
  return (
    <section aria-labelledby="beneficios-titulo" className="relative py-24 sm:py-32">
      <div className="aurora pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="container-x relative">
        <SectionHead id="beneficios-titulo" eyebrow="Alumínio e vidro" titulo="Bonito no projeto, tranquilo no dia a dia" />
        <ul className="grid border-t border-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          {BENEFICIOS.map((b, i) => (
            <li key={b.titulo} data-reveal style={delay(i * 90)}
              className="group border-b border-white/[0.08] py-8 sm:pr-8 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0">
              <Icon name={b.icon} size={24} className="text-brand-300 transition-transform duration-500 ease-out-expo group-hover:-translate-y-1" />
              <h3 className="mt-5 font-display text-lg font-semibold text-snow">{b.titulo}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-mist">{b.texto}</p>
            </li>
          ))}
        </ul>
        <div data-reveal className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-center">
          <p className="shrink-0 text-sm font-semibold uppercase tracking-[0.18em] text-brand-400">Onde aplicamos</p>
          <ul className="flex flex-wrap gap-2.5">
            {APLICACOES.map((a) => (
              <li key={a.titulo} className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-4 py-2 text-sm text-silver">
                <Icon name={a.icon} size={16} className="text-brand-300" />{a.titulo}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Contato() {
  const info = 'flex gap-3';
  const ico = 'mt-0.5 shrink-0 text-brand-400';
  return (
    <section id="contato" aria-labelledby="contato-titulo" className="container-x grid gap-10 py-24 sm:py-32 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
      <div className="space-y-8">
        <div>
          <div data-reveal><Eyebrow>Contato</Eyebrow></div>
          <SplitTitle id="contato-titulo" partes={['Fale com a gente']} className="font-display text-3xl font-semibold tracking-tight text-snow sm:text-4xl lg:text-5xl" />
          <p data-reveal style={delay(180)} className="mt-4 max-w-lg leading-relaxed text-mist">
            Prefere conversar? Chame no WhatsApp. Se preferir, deixe seus dados no formulário que a gente retorna.
          </p>
        </div>
        <ul data-reveal style={delay(240)} className="space-y-4 text-silver">
          <li className={info}><Icon name="mapPin" size={20} className={ico} /><span><b className="block text-sm text-snow">Endereço</b>{enderecoCompleto}</span></li>
          <li className={info}><Icon name="phone" size={20} className={ico} /><span><b className="block text-sm text-snow">Telefone / WhatsApp</b>
            <a href={`tel:+${SITE.whatsapp}`} className="hover:text-snow">{SITE.telefoneExibicao}</a></span></li>
          {SITE.email && <li className={info}><Icon name="mail" size={20} className={ico} /><span><b className="block text-sm text-snow">E-mail</b>
            <a href={`mailto:${SITE.email}`} className="hover:text-snow">{SITE.email}</a></span></li>}
          <li className={info}><Icon name="clock" size={20} className={ico} /><span><b className="block text-sm text-snow">Atendimento</b>
            {SITE.horario.map((h) => <span key={h.dias} className="block">{h.dias}: {h.horas}</span>)}</span></li>
        </ul>
        <div data-reveal style={delay(300)}>
          <Button href={waLink()} target="_blank" rel="noopener noreferrer" variante="whatsapp">
            <Icon name="whatsapp" size={22} /> Falar agora no WhatsApp<span className="sr-only"> (abre em nova aba)</span>
          </Button>
        </div>
        <div data-reveal style={delay(360)}><MapEmbed /></div>
      </div>
      <div data-reveal style={delay(120)}>
        <QuoteForm />
      </div>
    </section>
  );
}

export function Home() {
  return (
    <>
      <Hero />
      <Numeros />
      <section id="produtos" aria-labelledby="produtos-titulo" className="pb-24 pt-6 sm:pb-32 sm:pt-10">
        <Marquee itens={PRODUTOS.map((p) => p.nome)} />
        <div className="container-x mt-12 sm:mt-16">
          <SectionHead id="produtos-titulo" eyebrow="Produtos" titulo="O que fabricamos e instalamos">
            Escolha o produto para pedir o orçamento. Linha, cor e modelo a gente combina com você.
          </SectionHead>
          <ProductGrid itens={PRODUTOS} page="home" />
        </div>
      </section>
      <ComoTrabalhamos />
      <PorQueAluminio />
      <Contato />
    </>
  );
}
