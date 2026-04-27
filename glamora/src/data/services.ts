export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  category: 'facial' | 'hair' | 'bridal' | 'waxing' | 'nails' | 'package';
  image: string;
}

export const services: Service[] = [
  {
    id: '1',
    name: 'Luxury Gold Facial',
    description: 'Rejuvenate your skin with our 24K gold-infused facial treatment for a radiant glow.',
    price: 2499,
    duration: '60 min',
    category: 'facial',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400',
  },
  {
    id: '2',
    name: 'Diamond Glow Facial',
    description: 'Premium diamond dust exfoliation for flawless, luminous skin.',
    price: 3499,
    duration: '75 min',
    category: 'facial',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400',
  },
  {
    id: '3',
    name: 'Hair Styling & Blowout',
    description: 'Professional styling with premium products for any occasion.',
    price: 1499,
    duration: '45 min',
    category: 'hair',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400',
  },
  {
    id: '4',
    name: 'Hair Color & Highlights',
    description: 'Transform your look with expert coloring and highlights.',
    price: 3999,
    duration: '120 min',
    category: 'hair',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400',
  },
  {
    id: '5',
    name: 'Bridal Makeup',
    description: 'Complete bridal makeup with airbrush finish for your special day.',
    price: 15999,
    duration: '180 min',
    category: 'bridal',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400',
  },
  {
    id: '6',
    name: 'Full Body Waxing',
    description: 'Gentle and effective full body waxing with soothing aftercare.',
    price: 2999,
    duration: '90 min',
    category: 'waxing',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400',
  },
  {
    id: '7',
    name: 'Luxury Manicure',
    description: 'Pamper your hands with our spa manicure including massage and nail art.',
    price: 999,
    duration: '45 min',
    category: 'nails',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400',
  },
  {
    id: '8',
    name: 'Spa Pedicure',
    description: 'Relax with our signature pedicure featuring aromatherapy and exfoliation.',
    price: 1299,
    duration: '60 min',
    category: 'nails',
    image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=400',
  },
];

export const packages = [
  {
    id: 'p1',
    name: 'Bridal Glow Package',
    description: 'Complete pre-wedding beauty regimen including facial, body polish, mani-pedi, and trial makeup.',
    price: 24999,
    duration: '1 day',
    includes: ['Diamond Facial', 'Body Polish', 'Mani-Pedi', 'Trial Makeup', 'Hair Spa'],
    image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=400',
  },
  {
    id: 'p2',
    name: 'Party Ready Package',
    description: 'Get glamorous for any special occasion with makeup, hair styling, and quick facial.',
    price: 5999,
    duration: '3 hours',
    includes: ['Express Facial', 'Party Makeup', 'Hair Styling', 'Nail Polish'],
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400',
  },
  {
    id: 'p3',
    name: 'Festival Special',
    description: 'Celebrate in style with traditional makeup, mehndi, and complete grooming.',
    price: 8999,
    duration: '4 hours',
    includes: ['Traditional Makeup', 'Mehndi', 'Hair Styling', 'Mani-Pedi', 'Threading'],
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGJlYXV0eSUyMHNhbG9ufGVufDB8fDB8fHww',
  },
];

export const galleryImages = [
  'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600',
  'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600',
  'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600',
  'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600',
  'https://images.unsplash.com/photo-1519741497674-611481863552?w=600',
  'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=600',
  'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=600',
  'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600',
];