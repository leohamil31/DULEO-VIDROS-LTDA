// Toca a abertura escolhida por cima de uma imitação do topo do site. Tocar de novo repete.
(function () {
  var atual = null;
  function tocar(v) {
    if (atual) atual.remove();
    atual = document.getElementById('t' + v).content.firstElementChild.cloneNode(true);
    document.body.appendChild(atual);
    document.querySelectorAll('.controles button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.v === String(v)); });
    history.replaceState(null, '', '#' + v);
  }
  document.querySelector('.controles').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (b) tocar(b.dataset.v);
  });
  tocar((location.hash || '#1').slice(1) || 1);
})();
