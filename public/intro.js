// Abertura animada sempre que a pessoa chega ao site (link, WhatsApp, Google, digitando o endereço).
// Ao navegar entre páginas do próprio site ela não repete. Externo (não inline) por causa da CSP.
try {
  var r = document.referrer;
  if (r && new URL(r).origin === location.origin) document.documentElement.dataset.intro = 'skip';
} catch (e) { /* sem referrer válido: mostra a abertura */ }
