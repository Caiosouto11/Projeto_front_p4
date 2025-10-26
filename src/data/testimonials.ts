export type Testimonial = {
  id: number
  name: string
  role: string
  comment: string
  rating: number
  avatar: string
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Marina Souza',
    role: 'Food stylist',
    comment:
      'Os burgers têm aquele sabor defumado perfeito e o atendimento é sempre impecável. Virou ponto obrigatório nos meus roteiros gastronômicos.',
    rating: 5,
    avatar:
      'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 2,
    name: 'Lucas Andrade',
    role: 'Criador de conteúdo',
    comment:
      'Cardápio autoral e ingredientes frescos em cada detalhe. O combo vegetariano surpreende até quem é fã de carne.',
    rating: 5,
    avatar:
      'https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 3,
    name: 'Juliana Costa',
    role: 'Cliente fiel',
    comment:
      'Peço toda semana pelo WhatsApp e sempre chega quentinho. A experiência online é rápida e intuitiva.',
    rating: 4,
    avatar:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=300&q=80',
  },
]
