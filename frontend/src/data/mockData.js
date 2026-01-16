// Mock data for Balenciaga clone

export const collections = [
  {
    id: 1,
    name: 'FALL 26',
    slug: 'fall-26',
    image: 'https://images.unsplash.com/photo-1613909671501-f9678ffc1d33?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9ufGVufDB8fHx8MTc2ODYwNjA2N3ww&ixlib=rb-4.1.0&q=85',
    productCount: 48,
    description: 'Discover the latest Fall 26 collection featuring avant-garde designs and innovative silhouettes.'
  },
  {
    id: 2,
    name: 'NBA COLLECTION',
    slug: 'nba-collection',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjBmYXNoaW9ufGVufDB8fHx8MTc2ODYwNjA2N3ww&ixlib=rb-4.1.0&q=85',
    productCount: 32,
    description: 'Limited edition collaboration merging sport and luxury fashion aesthetics.'
  },
  {
    id: 3,
    name: 'LE CITY BAGS',
    slug: 'le-city-bags',
    image: 'https://images.unsplash.com/photo-1589363358751-ab05797e5629?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBmYXNoaW9ufGVufDB8fHx8MTc2ODYwNjA2N3ww&ixlib=rb-4.1.0&q=85',
    productCount: 24,
    description: 'Iconic city bags collection combining functionality with contemporary design.'
  },
  {
    id: 4,
    name: 'SPRING 26',
    slug: 'spring-26',
    image: 'https://images.unsplash.com/photo-1591884807235-1dc6c2e148b1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHw0fHxsdXh1cnklMjBmYXNoaW9ufGVufDB8fHx8MTc2ODYwNjA2N3ww&ixlib=rb-4.1.0&q=85',
    productCount: 56,
    description: 'Spring 26 collection showcasing fresh perspectives and refined craftsmanship.'
  }
];

export const products = [
  {
    id: 1,
    name: 'Oversized Wool Coat',
    slug: 'oversized-wool-coat-black',
    category: 'Ready-To-Wear',
    subcategory: 'Coats',
    gender: 'women',
    price: 2890,
    colors: ['Black', 'Beige', 'Grey'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1613728455120-d00493b5e77e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODF8MHwxfHNlYXJjaHwyfHxtaW5pbWFsaXN0JTIwZmFzaGlvbnxlbnwwfHx8fDE3Njg2MDYwNzl8MA&ixlib=rb-4.1.0&q=85',
      'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODF8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwZmFzaGlvbnxlbnwwfHx8fDE3Njg2MDYwNzl8MA&ixlib=rb-4.1.0&q=85'
    ],
    description: 'Oversized coat in premium wool blend. Features dropped shoulders, concealed button fastening, and side pockets.',
    materials: '80% Wool, 20% Polyamide',
    madeIn: 'Italy',
    new: true,
    collectionId: 1
  },
  {
    id: 2,
    name: 'Le City Medium Bag',
    slug: 'le-city-medium-bag-black',
    category: 'Bags',
    subcategory: 'Shoulder Bags',
    gender: 'women',
    price: 1950,
    colors: ['Black', 'White', 'Red'],
    sizes: ['One Size'],
    images: [
      'https://images.unsplash.com/photo-1591348278900-019a8a2a8b1d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTB8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiYWdzfGVufDB8fHx8MTc2ODYwNjA4NXww&ixlib=rb-4.1.0&q=85',
      'https://images.unsplash.com/photo-1590739225287-bd31519780c3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTB8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBiYWdzfGVufDB8fHx8MTc2ODYwNjA4NXww&ixlib=rb-4.1.0&q=85'
    ],
    description: 'Iconic Le City bag in grained calfskin. Features adjustable shoulder strap, studded details, and multiple compartments.',
    materials: '100% Calfskin Leather',
    madeIn: 'Italy',
    new: true,
    collectionId: 3
  },
  {
    id: 3,
    name: 'Minimal Leather Jacket',
    slug: 'minimal-leather-jacket-black',
    category: 'Ready-To-Wear',
    subcategory: 'Jackets',
    gender: 'women',
    price: 3200,
    colors: ['Black', 'Brown'],
    sizes: ['XS', 'S', 'M', 'L'],
    images: [
      'https://images.unsplash.com/photo-1572853566605-af9816b0a77a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODF8MHwxfHNlYXJjaHwzfHxtaW5pbWFsaXN0JTIwZmFzaGlvbnxlbnwwfHx8fDE3Njg2MDYwNzl8MA&ixlib=rb-4.1.0&q=85',
      'https://images.unsplash.com/photo-1621341103818-01dada8c6ef8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODF8MHwxfHNlYXJjaHw0fHxtaW5pbWFsaXN0JTIwZmFzaGlvbnxlbnwwfHx8fDE3Njg2MDYwNzl8MA&ixlib=rb-4.1.0&q=85'
    ],
    description: 'Classic leather jacket with modern proportions. Asymmetric zip closure, side pockets, and belted waist.',
    materials: '100% Lamb Leather',
    madeIn: 'Italy',
    new: false,
    collectionId: 1
  },
  {
    id: 4,
    name: 'Structured Shoulder Bag',
    slug: 'structured-shoulder-bag-beige',
    category: 'Bags',
    subcategory: 'Shoulder Bags',
    gender: 'women',
    price: 1650,
    colors: ['Beige', 'Black', 'Burgundy'],
    sizes: ['One Size'],
    images: [
      'https://images.unsplash.com/photo-1587467512961-120760940315?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTB8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjBiYWdzfGVufDB8fHx8MTc2ODYwNjA4NXww&ixlib=rb-4.1.0&q=85',
      'https://images.pexels.com/photos/135620/pexels-photo-135620.jpeg'
    ],
    description: 'Structured shoulder bag in premium leather. Magnetic closure, interior pockets, and gold-tone hardware.',
    materials: '100% Calf Leather',
    madeIn: 'Italy',
    new: true,
    collectionId: 3
  },
  {
    id: 5,
    name: 'Silk Slip Dress',
    slug: 'silk-slip-dress-white',
    category: 'Ready-To-Wear',
    subcategory: 'Dresses',
    gender: 'women',
    price: 1290,
    colors: ['White', 'Black', 'Champagne'],
    sizes: ['XS', 'S', 'M', 'L'],
    images: [
      'https://images.unsplash.com/photo-1613909671501-f9678ffc1d33?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9ufGVufDB8fHx8MTc2ODYwNjA2N3ww&ixlib=rb-4.1.0&q=85',
      'https://images.pexels.com/photos/336372/pexels-photo-336372.jpeg'
    ],
    description: 'Elegant silk slip dress with delicate straps. Bias-cut construction and subtle cowl neckline.',
    materials: '100% Silk',
    madeIn: 'France',
    new: true,
    collectionId: 4
  },
  {
    id: 6,
    name: 'Hourglass Small Bag',
    slug: 'hourglass-small-bag-black',
    category: 'Bags',
    subcategory: 'Top Handle Bags',
    gender: 'women',
    price: 2250,
    colors: ['Black', 'White', 'Pink'],
    sizes: ['One Size'],
    images: [
      'https://images.unsplash.com/photo-1591348278900-019a8a2a8b1d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTB8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiYWdzfGVufDB8fHx8MTc2ODYwNjA4NXww&ixlib=rb-4.1.0&q=85',
      'https://images.unsplash.com/photo-1590739225287-bd31519780c3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTB8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBiYWdzfGVufDB8fHx8MTc2ODYwNjA4NXww&ixlib=rb-4.1.0&q=85'
    ],
    description: 'Signature hourglass silhouette in smooth calfskin. Curved shape, top handle, and detachable shoulder strap.',
    materials: '100% Calfskin',
    madeIn: 'Italy',
    new: false,
    collectionId: 3
  }
];

// Generate more products
for (let i = 7; i <= 30; i++) {
  products.push({
    id: i,
    name: `Product ${i}`,
    slug: `product-${i}`,
    category: i % 2 === 0 ? 'Ready-To-Wear' : 'Bags',
    subcategory: i % 2 === 0 ? 'Jackets' : 'Shoulder Bags',
    gender: 'women',
    price: Math.floor(Math.random() * 3000) + 500,
    colors: ['Black', 'White', 'Beige'],
    sizes: i % 2 === 0 ? ['XS', 'S', 'M', 'L', 'XL'] : ['One Size'],
    images: [
      products[i % 6].images[0],
      products[(i + 1) % 6].images[0]
    ],
    description: `Premium ${i % 2 === 0 ? 'ready-to-wear' : 'bag'} piece from our latest collection. Crafted with attention to detail.`,
    materials: i % 2 === 0 ? '80% Wool, 20% Polyamide' : '100% Leather',
    madeIn: 'Italy',
    new: i % 5 === 0,
    collectionId: (i % 4) + 1
  });
}

export const orders = [
  {
    id: 'ORD-2026-001',
    date: '2026-01-10',
    status: 'Delivered',
    total: 4840,
    items: [
      { ...products[0], quantity: 1, selectedSize: 'M', selectedColor: 'Black' },
      { ...products[1], quantity: 1, selectedSize: 'One Size', selectedColor: 'Black' }
    ],
    tracking: 'DHL123456789',
    timeline: [
      { status: 'Order Placed', date: '2026-01-10', completed: true },
      { status: 'Processing', date: '2026-01-11', completed: true },
      { status: 'Shipped', date: '2026-01-12', completed: true },
      { status: 'Delivered', date: '2026-01-14', completed: true }
    ]
  },
  {
    id: 'ORD-2026-002',
    date: '2026-01-08',
    status: 'In Transit',
    total: 1650,
    items: [
      { ...products[3], quantity: 1, selectedSize: 'One Size', selectedColor: 'Beige' }
    ],
    tracking: 'UPS987654321',
    timeline: [
      { status: 'Order Placed', date: '2026-01-08', completed: true },
      { status: 'Processing', date: '2026-01-09', completed: true },
      { status: 'Shipped', date: '2026-01-10', completed: true },
      { status: 'In Transit', date: '2026-01-11', completed: false }
    ]
  }
];

export const faqData = [
  {
    category: 'Commandes',
    questions: [
      {
        question: 'Comment passer une commande ?',
        answer: 'Pour passer une commande, ajoutez les articles désirés à votre panier, puis cliquez sur "CHECKOUT". Suivez les étapes pour entrer vos informations de livraison et de paiement.'
      },
      {
        question: 'Puis-je modifier ma commande ?',
        answer: 'Les modifications peuvent être effectuées dans les 30 minutes suivant la confirmation de commande en contactant notre service client.'
      }
    ]
  },
  {
    category: 'Livraison',
    questions: [
      {
        question: 'Quels sont les délais de livraison ?',
        answer: 'Les délais de livraison standard sont de 3-5 jours ouvrables. La livraison express est disponible avec un délai de 1-2 jours ouvrables.'
      },
      {
        question: 'Livrez-vous à l\'international ?',
        answer: 'Oui, nous livrons dans plus de 100 pays à travers le monde. Les frais et délais varient selon la destination.'
      }
    ]
  },
  {
    category: 'Retours',
    questions: [
      {
        question: 'Quelle est votre politique de retour ?',
        answer: 'Vous disposez de 30 jours pour retourner un article dans son état d\'origine avec les étiquettes attachées. Les retours sont gratuits.'
      },
      {
        question: 'Comment effectuer un retour ?',
        answer: 'Connectez-vous à votre compte, accédez à vos commandes et sélectionnez "Retourner un article". Imprimez l\'étiquette de retour fournie.'
      }
    ]
  }
];
