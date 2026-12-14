import type { AnchorHTMLAttributes, ReactNode } from 'react';

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variante?: 'primario' | 'contorno' | 'whatsapp';
  tamanho?: 'md' | 'lg';
};

const VARIANTES = {
  primario: 'bg-brand-500 text-brand-950 hover:bg-brand-400',
  contorno: 'border border-white/20 text-snow hover:border-white/40 hover:bg-white/[0.04]',
  whatsapp: 'bg-wa text-[#052e16] hover:bg-[#3ee07d]',
};

/** Link com cara de botão: tamanho pelo conteúdo, cantos de 10px e resposta imediata ao toque (.btn no CSS). */
export function Button({ children, variante = 'primario', tamanho = 'md', className = '', ...rest }: Props) {
  const size = tamanho === 'lg' ? 'h-12 px-4 text-[0.95rem] sm:px-5' : 'h-10 px-4 text-sm';
  return (
    <a className={`btn inline-flex items-center justify-center gap-2 rounded-[10px] font-semibold ${size} ${VARIANTES[variante]} ${className}`} {...rest}>
      {children}
    </a>
  );
}
