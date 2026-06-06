import type { GoogleReview } from './types';

export const GOOGLE_RATING = {
  average: 4.9,
  total: 128,
} as const;

export const reviews: GoogleReview[] = [
  {
    id: '1',
    name: 'Mariana Costa',
    rating: 5,
    text: 'Atendimento impecável! Minha gata foi tratada com muito carinho e a equipe explicou tudo com clareza.',
    date: 'há 2 semanas',
    initial: 'M',
  },
  {
    id: '2',
    name: 'Ricardo Alves',
    rating: 5,
    text: 'Levei meu cachorro em emergência de madrugada e fomos atendidos rapidamente. Profissionais excelentes.',
    date: 'há 1 mês',
    initial: 'R',
  },
  {
    id: '3',
    name: 'Juliana Mendes',
    rating: 5,
    text: 'Clínica moderna, limpa e organizada. Confio totalmente no cuidado que dão ao meu pet.',
    date: 'há 3 semanas',
    initial: 'J',
  },
  {
    id: '4',
    name: 'Fernando Lima',
    rating: 4,
    text: 'Ótima estrutura e equipe atenciosa. O agendamento pelo WhatsApp facilitou muito nossa visita.',
    date: 'há 1 mês',
    initial: 'F',
  },
  {
    id: '5',
    name: 'Patrícia Souza',
    rating: 5,
    text: 'Acompanho meu labrador aqui há anos. Sempre recebo um atendimento humanizado e de qualidade.',
    date: 'há 2 meses',
    initial: 'P',
  },
  {
    id: '6',
    name: 'Lucas Ferreira',
    rating: 5,
    text: 'Vacinação, consultas e exames no mesmo lugar. Recomendo para quem busca segurança e confiança.',
    date: 'há 3 semanas',
    initial: 'L',
  },
];
