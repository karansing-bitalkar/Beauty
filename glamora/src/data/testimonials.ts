export interface Testimonial {
  id: string;
  name: string;
  role: string;
  image: string;
  rating: number;
  text: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    role: 'Bride',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    rating: 5,
    text: "Glamour made my wedding day absolutely magical! The bridal makeup was flawless and lasted throughout the entire ceremony. The team was so professional and made me feel like a princess.",
  },
  {
    id: '2',
    name: 'Anjali Kapoor',
    role: 'Regular Client',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    rating: 5,
    text: "I've been coming to Glamour for 3 years now. Their gold facial is divine! The ambiance is so relaxing, and the staff treats you like royalty. Highly recommend!",
  },
  {
    id: '3',
    name: 'Sneha Reddy',
    role: 'Fashion Designer',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    rating: 5,
    text: "As someone in the fashion industry, I'm very particular about beauty services. Glamour exceeds my expectations every single time. Their hair styling is world-class!",
  },
  {
    id: '4',
    name: 'Meera Patel',
    role: 'Corporate Executive',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    rating: 5,
    text: "Perfect for busy professionals like me. Quick, efficient, and amazing results. The party makeup package got me compliments all night. Love this place!",
  },
  {
    id: '5',
    name: 'Kavitha Nair',
    role: 'Bride',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150',
    rating: 5,
    text: "The bridal glow package was worth every rupee! My skin was glowing on my big day. The entire team was so caring and attentive. Thank you Glamour!",
  },
  {
    id: '6',
    name: 'Ritu Agarwal',
    role: 'Influencer',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150',
    rating: 5,
    text: "My go-to place for all beauty needs! The hygiene standards are impeccable, and the products they use are top-notch. My followers always ask about my glowing skin!",
  },
];