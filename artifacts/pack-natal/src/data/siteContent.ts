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

export interface ReceiveGroup {
  emoji: string;
  title: string;
  items: ReceiveItem[];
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
    src: 'img/receber/veja-o-que-vai-receber-01.webp',
    alt: 'Tags multiuso de Natal em 4 tamanhos: 5x9, 6,5x10, 5x8 e 7x10 cm, com bolas douradas, laços e árvore',
  },
  {
    src: 'img/receber/veja-o-que-vai-receber-02.webp',
    alt: 'Tags de Natal com Papai Noel, rena e boneco de neve e tags redondas com bico de papagaio e laço',
  },
  {
    src: 'img/receber/veja-o-que-vai-receber-03.webp',
    alt: 'Caixinha quadrada com Papai Noel e escrita Feliz Natal, amarrada com barbante',
  },
  {
    src: 'img/receber/veja-o-que-vai-receber-04.webp',
    alt: 'Cartela para petisco de cachorro com filhote de gorro: Um pet mais feliz também tem Natal',
  },
  {
    src: 'img/receber/veja-o-que-vai-receber-05.webp',
    alt: 'Duas tags na mão: rena com Feliz Natal e árvore enfeitada com Boas Festas',
  },
  {
    src: 'img/receber/veja-o-que-vai-receber-06.webp',
    alt: 'Enfeite redondo com laço: Papai Noel de um lado e calendário de janeiro do outro',
  },
  {
    src: 'img/receber/veja-o-que-vai-receber-07.webp',
    alt: 'Plaquinha do presépio com os blocos Saúde, Paz, Amor e União',
  },
  {
    src: 'img/receber/veja-o-que-vai-receber-08.webp',
    alt: 'Kit Natal Abençoado em azul e dourado: caixas, embalagem em pirâmide e rótulos de chocolate com o presépio',
  },
  {
    src: 'img/receber/veja-o-que-vai-receber-09.webp',
    alt: 'Envelopes de Feliz Natal com Papai Noel e xadrez, segurando bombom e sabonete',
  },
  {
    src: 'img/receber/veja-o-que-vai-receber-10.webp',
    alt: 'Embalagem para chocolate em barra com Papai Noel e tag Feliz Natal',
  },
  {
    src: 'img/receber/veja-o-que-vai-receber-11.webp',
    alt: 'Embalagens de Natal: caixa de chocolate com Papai Noel, envelope Doce Natal, cubo Com carinho e cinto do Papai Noel',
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
  },
  {
    emoji: '🎁',
    title: 'BÔNUS 2 — 50 Cartões de Natal',
    items: [
      { icon: 'envelope', text: '50 modelos de cartões de Natal' },
      { icon: 'download', text: 'Arquivos prontos para imprimir' },
    ],
  },
  {
    emoji: '🎁',
    title: 'BÔNUS 3 — 50 Porta-Bombons Natalinos',
    items: [
      { icon: 'gift', text: '50 modelos de porta-bombons natalinos' },
      { icon: 'download', text: 'Arquivos prontos para imprimir' },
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
  },
  {
    emoji: '🎁',
    title: 'BÔNUS 5 — Kit de Papelaria Natalina Premium',
    items: [
      { icon: 'seal', text: '64 elementos de papelaria natalina' },
      { icon: 'download', text: 'Arquivos prontos para imprimir' },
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
