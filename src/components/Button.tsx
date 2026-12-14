import type { AnchorHTMLAttributes, ReactNode } from 'react';

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variante?: 'primario' | 'vidro' | 'whatsapp';
  tamanho?: 'md' | 'lg';
};

const VARIANTES = {
  primario: 'btn-primario bg-brand-500 text-brand-950 hover:bg-brand-400',
  vidro: 'glass text-snow hover:border-white/20',
  whatsapp: 'btn-whatsapp bg-wa text-[#052e16] hover:bg-[#3ee07d]',
};

/** Link com cara de botão. Sobe 2px no hover e "afunda" ao clicar (resposta imediata ao toque). */
export function Button({ children, variante = 'primario', tamanho = 'md', className = '', ...rest }: Props) {
  const size = tamanho === 'lg' ? 'min-h-14 px-8 text-base' : 'min-h-12 px-6 text-[0.95rem]';
  return (
    <a className={`btn inline-flex items-center justify-center gap-2.5 ripple rounded-xl font-semibold ${size} ${VARIANTES[variante]} ${className}`} {...rest}>
      {children}
    </a>
  );
}
