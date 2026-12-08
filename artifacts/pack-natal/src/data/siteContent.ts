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
    title: '400 Modelos Exclusivos de Lembrancinhas de Natal',
    items: [
      { icon: 'file', text: 'Arquivos em PDF prontos para impressão' },
      { icon: 'grid', text: '400 modelos variados e criativos' },
      { icon: 'star', text: 'Artes natalinas em alta qualidade' },
      { icon: 'printer', text: 'Fácil de imprimir em casa ou na gráfica' },
      { icon: 'scissors', text: 'Prontas para recortar, montar e presentear' },
      { icon: 'gift', text: 'Opções para diferentes tipos de doces e pequenos brindes' },
    ],
  },
  {
    emoji: '🎁',
    title: 'BÔNUS 1 — 100 TAGS NATALINAS EXCLUSIVAS',
    items: [
      { icon: 'tag', text: '100 modelos de tags natalinas' },
      { icon: 'heart', text: 'Tags com mensagens carinhosas' },
      { icon: 'star', text: 'Tags divertidas e criativas' },
      { icon: 'users', text: 'Tags para presentes de familiares e amigos' },
      { icon: 'grad', text: 'Tags para presentes de professores e colegas' },
      { icon: 'download', text: 'Arquivos prontos para imprimir' },
    ],
  },
  {
    emoji: '🎁',
    title: 'BÔNUS 2 — 50 CARTÕES DE NATAL PARA PRESENTEAR',
    items: [
      { icon: 'envelope', text: '50 modelos de cartões natalinos' },
      { icon: 'tree', text: 'Cartões clássicos de Natal' },
      { icon: 'heart', text: 'Cartões com mensagens de carinho e gratidão' },
      { icon: 'usersAlt', text: 'Cartões para amigos e familiares' },
      { icon: 'grad', text: 'Cartões para alunos e professores' },
      { icon: 'briefcase', text: 'Cartões para clientes e colaboradores' },
      { icon: 'download', text: 'Arquivos prontos para imprimir' },
    ],
  },
  {
    emoji: '🎁',
    title: 'BÔNUS 3 — 50 PORTA-BOMBONS NATALINOS',
    items: [
      { icon: 'gift', text: '50 modelos de porta-bombons' },
      { icon: 'star', text: 'Modelos com Papai Noel e renas' },
      { icon: 'tree', text: 'Modelos com árvores e presentes' },
      { icon: 'smile', text: 'Opções para crianças' },
      { icon: 'users', text: 'Opções para familiares e amigos' },
      { icon: 'scissors', text: 'Moldes com linhas de corte e dobra' },
      { icon: 'download', text: 'Arquivos prontos para imprimir' },
    ],
  },
  {
    emoji: '🎁',
    title: 'BÔNUS 4 — KIT NATALINO INFANTIL',
    items: [
      { icon: 'pencil', text: 'Desenhos natalinos para colorir' },
      { icon: 'dots', text: 'Atividades de ligar pontos' },
      { icon: 'search', text: 'Jogos de encontrar diferenças' },
      { icon: 'wordGrid', text: 'Caça-palavras de Natal' },
      { icon: 'maze', text: 'Labirintos natalinos' },
      { icon: 'smile', text: 'Cartões infantis' },
      { icon: 'printer', text: 'Atividades para imprimir' },
    ],
  },
  {
    emoji: '🎁',
    title: 'BÔNUS 5 — KIT DE PAPELARIA NATALINA PREMIUM',
    items: [
      { icon: 'tag', text: 'Etiquetas para identificar presentes' },
      { icon: 'star', text: 'Adesivos decorativos natalinos' },
      { icon: 'envelope', text: 'Mini cartões' },
      { icon: 'seal', text: 'Selos natalinos' },
      { icon: 'heart', text: 'Bilhetinhos de agradecimento' },
      { icon: 'gift', text: 'Elementos decorativos para embalagens' },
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
  '400 Modelos de Lembrancinhas de Natal',
  'Arquivos em PDF',
  'Impressão ilimitada',
  'Acesso imediato após o pagamento',
];

export const COMPLETE_PLAN_BONUSES = [
  'Bônus 1: 100 Tags Natalinas Exclusivas',
  'Bônus 2: 50 Cartões de Natal para Presentear',
  'Bônus 3: 50 Porta-Bombons Natalinos',
  'Bônus 4: Kit Natalino Infantil',
  'Bônus 5: Kit de Papelaria Natalina Premium',
];

export const BASIC_PLAN_ITEMS = [
  '100 Modelos de Lembrancinhas de Natal',
  'Arquivos em PDF',
  'Impressão ilimitada',
  'Acesso imediato após o pagamento',
];

export const BASIC_PLAN_BONUSES = [
  'Bônus 1: 100 Tags Natalinas Exclusivas',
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
