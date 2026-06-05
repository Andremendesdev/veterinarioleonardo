import type { Feature } from './types';

export const features: Feature[] = [
  {
    id: 'humanizado',
    icon: 'heart',
    title: 'Atendimento Humanizado',
    description:
      'Cuidado personalizado e acolhimento em cada consulta, porque seu pet merece carinho de verdade.',
  },
  {
    id: 'tecnologia',
    icon: 'chip',
    title: 'Tecnologia Avançada',
    description:
      'Diagnósticos precisos com equipamentos de última geração para resultados mais rápidos e confiáveis.',
  },
  {
    id: 'equipe',
    icon: 'team',
    title: 'Equipe Especializada',
    description:
      'Veterinários experientes e atualizados, prontos para oferecer o melhor tratamento.',
  },
  {
    id: '24h',
    icon: 'clock',
    title: 'Atendimento 24 Horas',
    description:
      'Emergências atendidas a qualquer hora, com suporte dedicado quando você mais precisa.',
    highlight: '24',
  },
];
