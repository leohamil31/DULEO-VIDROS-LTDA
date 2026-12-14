/**
 * Fundo para o efeito de vidro: manchas de luz verdes, bem desfocadas, fixas atrás da página.
 * Os painéis "glass" desfocam essas luzes, dando a sensação de vidro fosco.
 * Desenhado uma vez (só transform anima, devagar); parado com "reduzir movimento".
 */
export function FundoVidro() {
  return (
    <div className="fundo-vidro" aria-hidden="true">
      <span className="luz luz-1" />
      <span className="luz luz-2" />
      <span className="luz luz-3" />
      <span className="luz luz-4" />
      <span className="fundo-grade" />
    </div>
  );
}
