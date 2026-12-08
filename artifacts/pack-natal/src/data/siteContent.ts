export type RowIconId =
  | 'file'
  | 'grid'
  | 'star'
  | 'printer'
  | 'scissors'
  | 'gift'
  | 'quotes'
  | 'heart'
  | 'grad'
  | 'briefcase'
  | 'cross'
  | 'users'
  | 'copy'
  | 'instagram'
  | 'stories'
  | 'chat'
  | 'envelope'
  | 'megaphone'
  | 'send'
  | 'poster'
  | 'sign'
  | 'bunting'
  | 'pin'
  | 'frame'
  | 'banner'
  | 'garland'
  | 'download'
  | 'tag'
  | 'tree'
  | 'usersAlt'
  | 'photo'
  | 'scissorsAlt'
  | 'smile'
  | 'pencil'
  | 'dots'
  | 'search'
  | 'wordGrid'
  | 'maze'
  | 'seal';

export interface ReceiveItem {
  icon: RowIconId;
  text: string;
}

export interface PreviewImage {
  src: string;
  alt: string;
  label: string;
}

export interface ReceiveGroup {
  emoji: string;
  title: string;
  items: ReceiveItem[];
  previews?: PreviewImage[];
}

export interface CategoryPreview {
  title: string;
  count: string;
  src: string;
  alt: string;
}

export interface MarqueeImage {
  src: string;
  alt: string;
}

export interface TestimonialSlide {
  src: string;
  alt: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const MARQUEE_IMAGES: MarqueeImage[] = [
  {
    src: 'img/produto/01-capa-quadrada.webp',
    alt: '400 Lembrancinhas de Natal para imprimir, recortar e presentear mais 5 bônus',
  },
  {
    src: 'img/produto/03-caixinhas-montadas.webp',
    alt: '50 caixinhas natalinas montadas em 10 formatos para imprimir e montar',
  },
  {
    src: 'img/produto/04-sacolinhas-e-cones.webp',
    alt: 'Sacolinhas e cones natalinos prontos para imprimir e montar',
  },
  {
    src: 'img/produto/05-tags.webp',
    alt: 'Bônus 1: 100 Tags Natalinas prontas para imprimir',
  },
  {
    src: 'img/produto/06-cartoes.webp',
    alt: 'Bônus 2: 50 Cartões de Natal prontos para imprimir',
  },
  {
    src: 'img/produto/07-porta-bombons.webp',
    alt: 'Bônus 3: 50 Porta-Bombons Natalinos prontos para imprimir',
  },
  {
    src: 'img/produto/08-kit-infantil.webp',
    alt: 'Bônus 4: Kit Natalino Infantil com 39 páginas de atividades e 2 páginas de respostas',
  },
  {
    src: 'img/produto/09-papelaria-premium.webp',
    alt: 'Bônus 5: Kit de Papelaria Natalina Premium com 64 elementos',
  },
];

export const CATEGORY_GALLERY: CategoryPreview[] = [
  {
    title: 'Caixinhas Natalinas',
    count: '50 modelos',
    src: 'img/produto/10-caixinhas-natalinas.webp',
    alt: 'Todos os 50 modelos da categoria Caixinhas Natalinas',
  },
  {
    title: 'Sacolinhas e Embalagens',
    count: '50 modelos',
    src: 'img/produto/11-sacolinhas-e-embalagens.webp',
    alt: 'Todos os 50 modelos da categoria Sacolinhas e Embalagens',
  },
  {
    title: 'Tags e Etiquetas',
    count: '50 modelos',
    src: 'img/produto/12-tags-e-etiquetas.webp',
    alt: 'Todos os 50 modelos da categoria Tags e Etiquetas',
  },
  {
    title: 'Cartões e Agradecimentos',
    count: '50 modelos',
    src: 'img/produto/13-cartoes-e-agradecimentos.webp',
    alt: 'Todos os 50 modelos da categoria Cartões e Agradecimentos',
  },
  {
    title: 'Porta-Bombons e Porta-Chocolates',
    count: '50 modelos',
    src: 'img/produto/14-porta-bombons-e-porta-chocolates.webp',
    alt: 'Todos os 50 modelos da categoria Porta-Bombons e Porta-Chocolates',
  },
  {
    title: 'Mimos para Crianças',
    count: '50 modelos',
    src: 'img/produto/15-mimos-para-criancas.webp',
    alt: 'Todos os 50 modelos da categoria Mimos para Crianças',
  },
  {
    title: 'Biscoitos e Guloseimas',
    count: '50 modelos',
    src: 'img/produto/16-biscoitos-e-guloseimas.webp',
    alt: 'Todos os 50 modelos da categoria Biscoitos e Guloseimas',
  },
  {
    title: 'Amigos, Família e Colegas',
    count: '50 modelos',
    src: 'img/produto/17-amigos-familia-e-colegas.webp',
    alt: 'Todos os 50 modelos da categoria Amigos, Família e Colegas',
  },
];

export const RECEIVE_GROUPS: ReceiveGroup[] = [
  {
    emoji: '🎁',
    title: '400 Lembrancinhas de Natal para Imprimir',
    items: [
      { icon: 'grid', text: '400 modelos de lembrancinhas de Natal' },
      { icon: 'star', text: '8 categorias organizadas' },
      { icon: 'gift', text: '50 modelos por categoria' },
      { icon: 'file', text: 'Arquivos em PDF prontos para impressão' },
      { icon: 'printer', text: 'Fácil de imprimir em casa ou na gráfica' },
      { icon: 'scissors', text: 'Prontas para recortar, montar e presentear' },
    ],
  },
  {
    emoji: '🎁',
    title: 'BÔNUS 1 — 100 Tags Natalinas',
    items: [
      { icon: 'tag', text: '100 modelos de tags natalinas' },
      { icon: 'download', text: 'Arquivos prontos para imprimir' },
    ],
    previews: [
      {
        src: 'img/produto/05-tags.webp',
        alt: 'Prévia do Bônus 1: 100 Tags Natalinas',
        label: 'Prévia das tags',
      },
      {
        src: 'img/produto/18-bonus-1-paginas.webp',
        alt: 'Todas as páginas do Bônus 1: 100 Tags Natalinas',
        label: 'Todas as páginas',
      },
    ],
  },
  {
    emoji: '🎁',
    title: 'BÔNUS 2 — 50 Cartões de Natal',
    items: [
      { icon: 'envelope', text: '50 modelos de cartões de Natal' },
      { icon: 'download', text: 'Arquivos prontos para imprimir' },
    ],
    previews: [
      {
        src: 'img/produto/06-cartoes.webp',
        alt: 'Prévia do Bônus 2: 50 Cartões de Natal',
        label: 'Prévia dos cartões',
      },
      {
        src: 'img/produto/19-bonus-2-paginas.webp',
        alt: 'Todas as páginas do Bônus 2: 50 Cartões de Natal',
        label: 'Todas as páginas',
      },
    ],
  },
  {
    emoji: '🎁',
    title: 'BÔNUS 3 — 50 Porta-Bombons Natalinos',
    items: [
      { icon: 'gift', text: '50 modelos de porta-bombons natalinos' },
      { icon: 'download', text: 'Arquivos prontos para imprimir' },
    ],
    previews: [
      {
        src: 'img/produto/07-porta-bombons.webp',
        alt: 'Prévia do Bônus 3: 50 Porta-Bombons Natalinos',
        label: 'Prévia dos porta-bombons',
      },
      {
        src: 'img/produto/20-bonus-3-modelos.webp',
        alt: 'Todos os 50 modelos do Bônus 3: Porta-Bombons Natalinos',
        label: 'Todos os 50 modelos',
      },
    ],
  },
  {
    emoji: '🎁',
    title: 'BÔNUS 4 — Kit Natalino Infantil',
    items: [
      { icon: 'pencil', text: '39 páginas de atividades natalinas' },
      { icon: 'file', text: '2 páginas de respostas' },
      { icon: 'printer', text: 'Arquivos prontos para imprimir' },
    ],
    previews: [
      {
        src: 'img/produto/08-kit-infantil.webp',
        alt: 'Prévia do Bônus 4: Kit Natalino Infantil',
        label: 'Prévia do kit infantil',
      },
      {
        src: 'img/produto/21-bonus-4-paginas.webp',
        alt: 'Todas as páginas do Bônus 4: Kit Natalino Infantil',
        label: 'Todas as páginas',
      },
    ],
  },
  {
    emoji: '🎁',
    title: 'BÔNUS 5 — Kit de Papelaria Natalina Premium',
    items: [
      { icon: 'seal', text: '64 elementos de papelaria natalina' },
      { icon: 'download', text: 'Arquivos prontos para imprimir' },
    ],
    previews: [
      {
        src: 'img/produto/09-papelaria-premium.webp',
        alt: 'Prévia do Bônus 5: Kit de Papelaria Natalina Premium',
        label: 'Prévia da papelaria',
      },
      {
        src: 'img/produto/22-bonus-5-paginas.webp',
        alt: 'Todas as páginas do Bônus 5: Kit de Papelaria Natalina Premium',
        label: 'Todas as páginas',
      },
    ],
  },
];

export const TESTIMONIALS: TestimonialSlide[] = [
  {
    src: 'img/depoimento-1.jpg',
    alt: 'Print de conversa no WhatsApp: cliente recebe o material, envia o comprovante de pagamento e agradece',
  },
  {
    src: 'img/depoimento-2.jpg',
    alt: 'Print de conversa no WhatsApp: cliente diz que gostou demais, que é tudo com qualidade e que cada modelo é mais lindo do que o outro',
  },
  {
    src: 'img/depoimento-3.jpg',
    alt: 'Print de conversa no WhatsApp: cliente diz que gostou muito do arquivo, elogia e pergunta se há outros materiais',
  },
  {
    src: 'img/depoimento-4.jpg',
    alt: 'Print de conversa no WhatsApp: cliente diz que amou, que tem várias artes e agradece',
  },
  {
    src: 'img/depoimento-5.jpg',
    alt: 'Print de conversa no WhatsApp: cliente agradece o atendimento, elogia a qualidade e a organização do material e dá nota 10 de 10',
  },
];

export const COMPLETE_PLAN_ITEMS = [
  '400 Lembrancinhas de Natal (8 categorias com 50 modelos cada)',
  'Arquivos em PDF',
  'Impressão ilimitada',
  'Acesso imediato após o pagamento',
];

export const COMPLETE_PLAN_BONUSES = [
  'Bônus 1: 100 Tags Natalinas',
  'Bônus 2: 50 Cartões de Natal',
  'Bônus 3: 50 Porta-Bombons Natalinos',
  'Bônus 4: Kit Natalino Infantil (39 páginas de atividades + 2 de respostas)',
  'Bônus 5: Kit de Papelaria Natalina Premium (64 elementos)',
];

export const BASIC_PLAN_ITEMS = [
  '100 Modelos de Lembrancinhas de Natal',
  'Arquivos em PDF',
  'Impressão ilimitada',
  'Acesso imediato após o pagamento',
];

export const BASIC_PLAN_BONUSES = [
  'Bônus 1: 100 Tags Natalinas',
];

export const CHECKOUT_URLS = {
  basic: '#checkout-em-breve',
  complete: '#checkout-em-breve',
  upsellDiscount: '#checkout-em-breve',
};

export const FAQ_ITEMS: FaqEntry[] = [
  {
    id: '1',
    question: 'Como recebo os arquivos?',
    answer:
      'Após a confirmação do pagamento, você recebe as instruções de acesso aos arquivos digitais.',
  },
  {
    id: '2',
    question: 'Posso imprimir em casa?',
    answer:
      'Sim. Os arquivos foram preparados para que você possa imprimir utilizando uma impressora comum.',
  },
  {
    id: '3',
    question: 'Funciona em qualquer impressora?',
    answer:
      'Sim. Você pode imprimir em casa ou levar os arquivos até uma gráfica de sua preferência.',
  },
  {
    id: '4',
    question: 'Posso imprimir quantas vezes quiser?',
    answer:
      'Sim. Depois de receber os arquivos, você pode imprimir novamente sempre que precisar para uso próprio.',
  },
  {
    id: '5',
    question: 'Preciso saber mexer no Canva ou em algum programa?',
    answer:
      'Não. As lembrancinhas já vão prontas para impressão. É só escolher o modelo, imprimir, recortar e montar.',
  },
  {
    id: '6',
    question: 'Os bônus já estão inclusos?',
    answer: 'Os cinco bônus fazem parte do Kit Completo.',
  },
  {
    id: '7',
    question: 'Até quando terei acesso?',
    answer:
      'Após a compra, você poderá acessar os materiais conforme as condições informadas na área de entrega do produto.',
  },
];

export function withCurrentParams(url: string): string {
  if (typeof window === 'undefined') return url;
  const qs = window.location.search.replace(/^\?/, '');
  if (!qs) return url;
  return url + (url.indexOf('?') === -1 ? '?' : '&') + qs;
}
