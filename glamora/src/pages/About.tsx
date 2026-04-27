import { motion } from 'framer-motion';
import { Award, Users, Heart, Sparkles, CheckCircle } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const stats = [
  { icon: Users, value: '10,000+', label: 'Happy Clients' },
  { icon: Award, value: '15+', label: 'Years Experience' },
  { icon: Heart, value: '50+', label: 'Expert Stylists' },
  { icon: Sparkles, value: '100+', label: 'Services' },
];

const values = [
  'Premium international beauty products',
  'Certified and experienced beauticians',
  'Sterilized tools and hygienic environment',
  'Personalized consultation for every client',
  'Relaxing and luxurious ambiance',
  'Affordable luxury for everyone',
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-20 bg-[var(--gradient-hero)] relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 0.2, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute top-10 right-0 w-96 h-96 bg-blush rounded-full blur-3xl"
        />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="text-rose-gold font-medium">Our Story</span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-plum mt-2 mb-6">
              Where Every Visit Becomes a Beautiful Experience
            </h1>
            <p className="text-lg text-muted-foreground">
              Glamour Beauty Parlour has been crafting beauty experiences since 2009, 
              combining expertise, luxury, and personalized care.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-plum mb-6">
                A Legacy of Beauty & Excellence
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Founded by Meera Sharma, a visionary with over two decades of experience in the beauty industry, 
                Glamour Beauty Parlour began as a small studio with a big dream: to create a sanctuary where 
                every individual feels valued, pampered, and beautiful.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Today, we've grown into one of Delhi's most trusted beauty destinations, serving over 10,000 
                satisfied clients. Our team of 50+ certified professionals brings together traditional techniques 
                and modern innovations to deliver exceptional results.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We believe that beauty is not just about appearance—it's about confidence, self-care, and 
                the joy of being your best self. Every treatment we offer is designed with this philosophy at heart.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400"
                  alt="Salon"
                  className="rounded-2xl w-full aspect-[4/5] object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400"
                  alt="Hair styling"
                  className="rounded-2xl w-full aspect-square object-cover"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img
                  src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400"
                  alt="Beauty treatment"
                  className="rounded-2xl w-full aspect-square object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400"
                  alt="Facial"
                  className="rounded-2xl w-full aspect-[4/5] object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-plum">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-plum-foreground/10 flex items-center justify-center">
                  <stat.icon className="w-8 h-8 text-rose-gold" />
                </div>
                <div className="text-4xl font-serif font-bold text-plum-foreground mb-2">{stat.value}</div>
                <div className="text-plum-foreground/70">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-nude/50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-rose-gold font-medium">Our Promise</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-plum mt-2 mb-6">
                What Sets Us Apart
              </h2>
              <p className="text-muted-foreground mb-8">
                At Glamour, we're committed to providing an exceptional experience that goes beyond just beauty treatments.
              </p>
              <div className="space-y-4">
                {values.map((value, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-rose-gold flex-shrink-0" />
                    <span className="text-foreground">{value}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?w=600"
                alt="Bridal makeup"
                className="rounded-3xl w-full aspect-[4/5] object-cover"
              />
              <div className="absolute -bottom-6 -left-6 glass-card p-6 rounded-2xl">
                <div className="text-3xl font-serif font-bold text-plum">100%</div>
                <div className="text-sm text-muted-foreground">Client Satisfaction</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;