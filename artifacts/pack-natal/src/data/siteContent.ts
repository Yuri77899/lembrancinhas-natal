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
  | 'scissorsAlt';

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
    title: '300 Modelos Exclusivos de Lembrancinhas de Natal',
    items: [
      { icon: 'file', text: 'Arquivos em PDF prontos para impressão' },
      { icon: 'grid', text: '300 modelos variados e criativos' },
      { icon: 'star', text: 'Artes natalinas em alta qualidade' },
      { icon: 'printer', text: 'Fácil de imprimir em casa ou na gráfica' },
      { icon: 'scissors', text: 'Prontas para recortar, montar e presentear' },
      { icon: 'gift', text: 'Opções para diferentes tipos de doces e pequenos brindes' },
    ],
  },
  {
    emoji: '🎁',
    title: 'BÔNUS 1 — Pack com 300 Frases e Mensagens Prontas de Natal',
    items: [
      { icon: 'quotes', text: '100 frases curtas de Natal' },
      { icon: 'heart', text: '60 mensagens de carinho e gratidão' },
      { icon: 'grad', text: '50 mensagens para alunos e professores' },
      { icon: 'briefcase', text: '40 mensagens para colaboradores e clientes' },
      { icon: 'cross', text: '30 mensagens cristãs de Natal' },
      { icon: 'users', text: '20 mensagens para amigos e familiares' },
      { icon: 'copy', text: 'É só copiar e usar' },
    ],
  },
  {
    emoji: '🎁',
    title: 'BÔNUS 2 — Kit com 30 Artes Prontas para Divulgação do Natal',
    items: [
      { icon: 'instagram', text: '10 posts para Instagram e Facebook' },
      { icon: 'stories', text: '8 Stories prontos' },
      { icon: 'chat', text: '6 cards para WhatsApp' },
      { icon: 'envelope', text: '4 convites digitais de Natal' },
      { icon: 'megaphone', text: '2 avisos de confraternização' },
      { icon: 'send', text: 'Artes prontas para publicar' },
    ],
  },
  {
    emoji: '🎁',
    title: 'BÔNUS 3 — Kit com 30 Itens de Decoração Natalina para Imprimir',
    items: [
      { icon: 'poster', text: '8 cartazes decorativos' },
      { icon: 'sign', text: '6 plaquinhas com frases natalinas' },
      { icon: 'bunting', text: '6 bandeirolas de Natal' },
      { icon: 'pin', text: '4 elementos para mural' },
      { icon: 'frame', text: '3 mini painéis decorativos' },
      { icon: 'banner', text: '2 faixas de Natal' },
      { icon: 'garland', text: '1 varal decorativo' },
      { icon: 'download', text: 'Arquivos prontos para imprimir' },
    ],
  },
  {
    emoji: '🎁',
    title: 'BÔNUS 4 — 150 Modelos de Tags Natalinas',
    items: [
      { icon: 'tag', text: '150 modelos de tags de Natal' },
      { icon: 'cross', text: 'Tags cristãs de Natal' },
      { icon: 'tree', text: 'Tags natalinas para todas as ocasiões' },
      { icon: 'download', text: 'Arquivos prontos para imprimir' },
    ],
  },
  {
    emoji: '🎁',
    title: 'BÔNUS 5 — Kit com 30 Cartões de Natal Prontos para Imprimir',
    items: [
      { icon: 'envelope', text: '8 cartões clássicos de Natal' },
      { icon: 'cross', text: '6 cartões cristãos com versículo' },
      { icon: 'grad', text: '5 cartões para alunos e professores' },
      { icon: 'briefcase', text: '5 cartões para clientes e colaboradores' },
      { icon: 'usersAlt', text: '4 cartões para amigos e familiares' },
      { icon: 'photo', text: '2 cartões com espaço para foto' },
      { icon: 'scissorsAlt', text: 'É só imprimir, dobrar e entregar' },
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
  '300 Modelos de Lembrancinhas de Natal',
  'Arquivos em PDF',
  'Impressão ilimitada',
  'Acesso imediato após o pagamento',
];

export const COMPLETE_PLAN_BONUSES = [
  'Bônus 1: 300 Frases e Mensagens Prontas de Natal',
  'Bônus 2: 30 Artes Prontas para Divulgação',
  'Bônus 3: 30 Itens de Decoração Natalina',
  'Bônus 4: 150 Modelos de Tags Natalinas',
  'Bônus 5: 30 Cartões de Natal Prontos para Imprimir',
];

export const BASIC_PLAN_ITEMS = [
  '50 Modelos de Lembrancinhas de Natal',
  'Arquivos em PDF',
  'Impressão ilimitada',
  'Acesso imediato após o pagamento',
];

export const CHECKOUT_URLS = {
  basic: 'https://checkout.lowify.com.br/checkout.php?product_id=fDf91d',
  complete: 'https://checkout.lowify.com.br/go.php?offer=8ceea0fa',
  upsellDiscount: 'https://checkout.lowify.com.br/go.php?offer=932bb66d',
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
