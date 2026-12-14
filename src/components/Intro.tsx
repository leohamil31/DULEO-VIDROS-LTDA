/**
 * Abertura "Clássica": a logo da empresa cresce com um brilho verde, o nome sobe logo abaixo,
 * uma linha se desenha e a tela escura sobe como uma cortina revelando o site (~2,4 s).
 * Aparece sempre que alguém chega ao site; ao navegar entre páginas internas, public/intro.js marca
 * <html data-intro="skip">. Só CSS: some sozinha mesmo sem JS e não bloqueia cliques.
 * Com "reduzir movimento" vira um esmaecimento simples, sem deslocamentos.
 */
export function Intro() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-conteudo">
        <img className="intro-logo" src="img/logo-mark.png" alt="" width={260} height={185} fetchPriority="high" />
        <p className="intro-nome"><b>DULEO</b><span>VIDROS</span></p>
        <span className="intro-linha" />
      </div>
    </div>
  );
}
