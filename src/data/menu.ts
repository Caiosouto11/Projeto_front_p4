export const MENU_CATEGORIES = ['Tradicional', 'Artesanal'] as const

export type MenuCategory = (typeof MENU_CATEGORIES)[number]

export type MenuItem = {
  id: string
  name: string
  description: string
  price: number
  category: MenuCategory
  image: string
  highlights: string[]
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'classic-house',
    name: 'Clássico da Casa',
    description:
      'Blend Angus 180g, queijo prato derretido, alface, tomate confit e molho especial da casa.',
    price: 29.9,
    category: 'Tradicional',
    image:
      'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=800&q=80',
    highlights: ['Tradicional', 'Molho secreto'],
  },
  {
    id: 'smoked-brisket',
    name: 'Smoked Brisket',
    description:
      'Brisket defumado por 12h, cheddar inglês, cebola caramelizada no bourbon e aioli de alho negro.',
    price: 38.9,
    category: 'Artesanal',
    image:
      'https://images.pexels.com/photos/2983101/pexels-photo-2983101.jpeg?auto=compress&cs=tinysrgb&w=800',
    highlights: ['Defumado', 'Queridinho do chef'],
  },
  {
    id: 'cheddar-bacon',
    name: 'Cheddar Bacon',
    description:
      'Dois smash burgers, cheddar cremoso, bacon artesanal e crispy de cebola.',
    price: 33.5,
    category: 'Tradicional',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    highlights: ['Duplo', 'Crocante'],
  },
  {
    id: 'trufado-malte',
    name: 'Trufado Malte',
    description:
      'Blend wagyu, brie maçaricado, cogumelos salteados e redução de malte com azeite trufado.',
    price: 42.9,
    category: 'Artesanal',
    image:
      'https://images.pexels.com/photos/2271101/pexels-photo-2271101.jpeg?auto=compress&cs=tinysrgb&w=800',
    highlights: ['Wagyu', 'Brie', 'Signature'],
  },
]
