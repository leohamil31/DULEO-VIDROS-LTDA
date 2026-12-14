/**
 * Abertura ao entrar no site: a logo da empresa aparece grande, com um brilho verde; o nome sobe letra a letra
 * e a cortina sobe revelando a página (~1,5 s). Aparece sempre que alguém chega ao site; ao navegar
 * entre páginas internas, public/intro.js marca <html data-intro="skip">. É só CSS: some sozinha mesmo
 * sem JS e não bloqueia cliques. Com "reduzir movimento" vira um esmaecimento simples, sem deslocamentos.
 */
export function Intro() {
  const letras = (t: string, base: number) =>
    [...t].map((c, i) => <span key={i} style={{ animationDelay: `${base + i * 40}ms` }}>{c}</span>);
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-conteudo">
        <span className="intro-logo">
          <img src="img/logo-mark.png" alt="" width={260} height={185} fetchPriority="high" />
        </span>
        <p className="intro-nome">
          <b>{letras('DULEO', 260)}</b>
          <span className="intro-nome-2">{letras('VIDROS', 460)}</span>
        </p>
        <span className="intro-linha" />
      </div>
    </div>
  );
}
