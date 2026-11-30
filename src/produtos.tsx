export type Produto = { id: string; nome: string; desc: string };

// Fotos em public/img/produtos/<id>.jpg, <id>.webp e <id>-480.webp (800×533).
export const PRODUTOS: Produto[] = [
  { id: 'esquadrias', nome: 'Esquadrias de alumínio', desc: 'Portas, janelas, maxim-ar e fixo em diversas linhas e cores.' },
  { id: 'fachada', nome: 'Fachada glazing', desc: 'Pele de vidro e Structural Glazing para fachadas modernas.' },
  { id: 'guarda', nome: 'Guarda-corpos', desc: 'Vidro e alumínio para escadas, varandas e terraços.' },
  { id: 'brises', nome: 'Brises de alumínio', desc: 'Controle de luz e calor com estilo para a fachada.' },
  { id: 'temperado', nome: 'Vidros temperados', desc: 'Portas, janelas e divisórias em vidro temperado.' },
  { id: 'box', nome: 'Box de banheiro', desc: 'Box em vidro temperado sob medida.' },
  { id: 'sacada', nome: 'Fechamento de sacada', desc: 'Protege do vento e da chuva sem tirar a vista.' },
  { id: 'acm', nome: 'ACM', desc: 'Revestimento em painel composto de alumínio.' },
];
