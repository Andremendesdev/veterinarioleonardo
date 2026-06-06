export const CLINIC = {
  name: 'Clínica Mascote',
  tagline: 'Clínica Veterinária',
  phone: '(11) 99999-9999',
  phoneHref: 'tel:+5511999999999',
  whatsappNumber: '5511999999999',
  whatsappMessage: 'Olá! Gostaria de agendar uma consulta na clínica.',
  whatsappTalkMessage: 'Olá! Gostaria de falar com a clínica.',
  address: {
    street: 'Av. Paulista, 1000',
    neighborhood: 'Bela Vista',
    city: 'São Paulo - SP',
    zip: '01310-100',
    full: 'Av. Paulista, 1000 — Bela Vista, São Paulo - SP, 01310-100',
  },
  hours: 'Seg–Dom, 24 horas',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Av.+Paulista,+1000,+São+Paulo,+SP&hl=pt-BR&z=15&output=embed',
  mapLink: 'https://maps.google.com/?q=Av.+Paulista,+1000,+São+Paulo,+SP',
  googleReviewUrl: 'https://maps.google.com/?q=Av.+Paulista,+1000,+São+Paulo,+SP',
} as const;

export const NAV_LINKS = [
  { href: '#inicio', label: 'Início' },
  { href: '#diferenciais', label: 'Diferenciais' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#avaliacoes', label: 'Avaliações' },
  { href: '#contato', label: 'Contato' },
] as const;

export function getWhatsAppHref(message: string = CLINIC.whatsappMessage) {
  return `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
