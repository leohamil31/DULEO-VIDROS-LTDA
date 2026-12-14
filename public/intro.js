// Abertura animada só na primeira página da visita (roda antes da página aparecer; é externo por causa da CSP).
try {
  if (sessionStorage.getItem('duleo_intro')) document.documentElement.dataset.intro = 'skip';
  else sessionStorage.setItem('duleo_intro', '1');
} catch (e) { document.documentElement.dataset.intro = 'skip'; }
