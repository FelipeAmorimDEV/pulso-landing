// Configuração central do site: SEO, contato e dados de demonstração.
// Edite aqui — os componentes leem tudo deste arquivo.

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://pulso.cash').replace(/\/$/, '');

export const site = {
  name: 'Pulso',
  legalName: 'Pulso Tecnologia para Eventos',
  title: 'Pulso | Ingressos, cashless NFC e PDV para eventos',
  shortTitle: 'Pulso | O futuro dos eventos',
  description:
    'A Pulso é a tecnologia por trás dos grandes eventos: venda de ingressos, pagamento cashless com pulseira NFC, recarga via Pix e PDV para bares, tudo numa só plataforma, com operação ao vivo.',
  keywords: [
    'ingressos para eventos',
    'sistema cashless',
    'pulseira NFC',
    'cashless para festival',
    'PDV para eventos',
    'venda de ingressos online',
    'controle de acesso QR code',
    'recarga Pix evento',
    'gestão de eventos',
    'tecnologia para festivais',
    'Pernambuco',
    'Petrolina',
  ],
  locale: 'pt_BR',
  instagram: 'pulso.cash',
  region: { city: 'Petrolina', state: 'PE', country: 'BR' },
  ogImage: { src: '/img/og-pulso.jpg', width: 1200, height: 630, alt: 'Público de festival sob luzes verdes em evento da Pulso' },
} as const;

// --- WhatsApp -------------------------------------------------------------
export const WHATSAPP_NUMBER = '5587996580688';
export const WHATSAPP_DISPLAY = '+55 (87) 99658-0688';

export function whatsappLink(message = 'Olá! Vim pelo site da Pulso e quero levar ingressos, cashless e PDV para o meu evento.') {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const RESPONSE_TIME = 'menos de 1 hora, em horário comercial';

// --- Dados de demonstração (ilustrativos) ---------------------------------------
export const demoEvent = {
  name: 'Sertão Open Air',
  ticketDate: '14.03.27',
  ticketTime: '22H',
  ticketCode: 'PLS-7Q2M-48',
  photoTime: '00:47',
  peak: { time: '00:47', perMinute: '2.476' },
  revenue: 1_486_270,
  revenueSplit: [
    ['Ingressos', 44],
    ['Bares', 36],
    ['Recargas', 20],
  ] as const,
  consumption: { drinks: 58, food: 29, other: 13 },
  stats: [
    { label: 'Caixas abertos', value: '48' },
    { label: 'Caixas conferidos', value: '46 ✓', accent: true },
    { label: 'Pulseiras ativas', value: '21.380' },
    { label: 'Leituras na portaria', value: '29.654' },
  ],
};

export type Txn = { time: string; where: string; what: string; value: string; status: 'OK' | 'NEG' };

export const feedInitial: Txn[] = [
  { time: '00:47:31', where: 'PDV 06', what: 'Bar do palco', value: '− R$ 32,00', status: 'OK' },
  { time: '00:47:28', where: 'Portão A', what: 'Pista · 2º lote', value: 'Validado', status: 'OK' },
  { time: '00:47:24', where: 'Recarga', what: 'Pix', value: '+ R$ 80,00', status: 'OK' },
  { time: '00:47:19', where: 'PDV 12', what: 'Espetinho', value: '− R$ 22,00', status: 'OK' },
  { time: '00:47:15', where: 'Portão C', what: 'Área VIP', value: 'Já usado', status: 'NEG' },
  { time: '00:47:10', where: 'PDV 03', what: 'Bar da pista', value: '− R$ 15,00', status: 'OK' },
  { time: '00:47:06', where: 'Recarga', what: 'Cartão', value: '+ R$ 120,00', status: 'OK' },
];

export const feedPool: Omit<Txn, 'time'>[] = [
  { where: 'PDV 06', what: 'Bar do palco', value: '− R$ 28,00', status: 'OK' },
  { where: 'Portão A', what: 'Pista · 2º lote', value: 'Validado', status: 'OK' },
  { where: 'Recarga', what: 'Pix', value: '+ R$ 60,00', status: 'OK' },
  { where: 'PDV 12', what: 'Espetinho', value: '− R$ 18,00', status: 'OK' },
  { where: 'PDV 09', what: 'Açaí', value: '− R$ 25,00', status: 'OK' },
  { where: 'Portão B', what: 'Área VIP', value: 'Validado', status: 'OK' },
  { where: 'Recarga', what: 'Cartão', value: '+ R$ 100,00', status: 'OK' },
  { where: 'PDV 02', what: 'Lounge', value: '− R$ 46,00', status: 'OK' },
  { where: 'Portão A', what: 'Pista · 1º lote', value: 'Já usado', status: 'NEG' },
];

export const faq = [
  {
    q: 'O que a Pulso faz?',
    a: 'A Pulso reúne venda de ingressos, pagamento cashless com pulseira NFC, recarga via Pix e PDV para bares e restaurantes numa só plataforma, com relatórios ao vivo para quem organiza.',
  },
  {
    q: 'Como funciona o cashless com pulseira NFC?',
    a: 'O público recarrega a pulseira por Pix ou cartão e paga encostando no leitor. Sem dinheiro, sem troco e sem fila no caixa. O saldo que sobrar pode ser devolvido.',
  },
  {
    q: 'Para que tipo de evento a Pulso serve?',
    a: 'Festivais, shows, festas, eventos corporativos e esportivos, de algumas centenas a dezenas de milhares de pessoas.',
  },
  {
    q: 'Como peço uma proposta?',
    a: `Chame a gente no WhatsApp ${WHATSAPP_DISPLAY}. Respondemos em ${RESPONSE_TIME}.`,
  },
];
