import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  image: string;
  rating: number;
  text: string;
}

const testimonials: Testimonial[] = [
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

export const Testimonials = () => {
  return (
    <section className="py-24 bg-nude/50 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-rose-gold font-medium">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-plum mt-2 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-muted-foreground">
            Don't just take our word for it – hear from our beautiful clients.
          </p>
        </motion.div>

        {/* Scrolling testimonials */}
        <div className="relative">
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: '-50%' }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="flex gap-6"
          >
            {[...testimonials, ...testimonials].map((testimonial, index) => (
              <div
                key={`${testimonial.id}-${index}`}
                className="flex-shrink-0 w-[400px] glass-card p-6 rounded-2xl"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-rose-gold"
                  />
                  <div>
                    <h4 className="font-semibold text-plum">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                  <Quote className="w-8 h-8 text-blush/50 ml-auto" />
                </div>
                
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-rose-gold text-rose-gold" />
                  ))}
                </div>
                
                <p className="text-muted-foreground text-sm leading-relaxed">
                  "{testimonial.text}"
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { value: '10,000+', label: 'Happy Clients' },
            { value: '4.9', label: 'Average Rating' },
            { value: '15+', label: 'Years Experience' },
            { value: '50+', label: 'Expert Stylists' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-serif font-bold text-rose-gold mb-2">
                {stat.value}
              </div>
              <div className="text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};