import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, Star, Award, Heart, Shield, Clock, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Testimonials } from '@/components/Testimonials';
import { services, packages } from '@/data/services';
import heroImage from '@/assets/hero-beauty.jpg';
import bridalImage from '@/assets/bridal-makeup.jpg';
import hairImage from '@/assets/hair-styling.jpg';
import facialImage from '@/assets/facial-treatment.jpg';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const customGalleryImages = [heroImage, bridalImage, hairImage, facialImage];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Glamour Beauty Salon" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent" />
        </div>
        
        {/* Decorative elements */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 0.2, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute top-20 right-10 w-72 h-72 bg-blush rounded-full blur-3xl"
        />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blush/30 border border-blush mb-8"
            >
              <Sparkles className="w-4 h-4 text-rose-gold" />
              <span className="text-sm font-medium text-plum">Welcome to Luxury Beauty</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-5xl md:text-7xl font-serif font-bold text-plum mb-6 leading-tight"
            >
              Where Beauty
              <br />
              <span className="text-gradient bg-gradient-to-r from-plum via-rose-gold to-blush bg-clip-text text-transparent">
                Meets Elegance
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl"
            >
              Experience premium beauty treatments in a serene, luxurious environment. 
              Our expert beauticians craft personalized experiences just for you.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link to="/book">
                <Button variant="luxury" size="xl" className="gap-2">
                  Book Appointment
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/services">
                <Button variant="luxury-outline" size="xl">
                  Explore Services
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-plum/30 flex justify-center pt-2"
          >
            <div className="w-1.5 h-3 bg-plum/40 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden">
                <img
                  src={facialImage}
                  alt="Beauty salon interior"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 glass-card p-6 rounded-2xl shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-blush flex items-center justify-center">
                    <Award className="w-8 h-8 text-plum" />
                  </div>
                  <div>
                    <div className="text-3xl font-serif font-bold text-plum">15+</div>
                    <div className="text-sm text-muted-foreground">Years Experience</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-rose-gold font-medium">About Us</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-plum mt-2 mb-6">
                A Sanctuary of Beauty & Wellness
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Glamour Beauty Parlour has been transforming beauty experiences since 2009. 
                Our journey began with a simple vision: to create a haven where every individual 
                feels pampered, beautiful, and confident.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                We use only premium, internationally acclaimed products and maintain the highest 
                standards of hygiene. Our team of certified beauticians brings expertise, creativity, 
                and personalized care to every service.
              </p>
              <Link to="/about">
                <Button variant="luxury-outline" size="lg">
                  Learn More About Us
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-nude/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <span className="text-rose-gold font-medium">Our Services</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-plum mt-2 mb-4">
              Premium Beauty Treatments
            </h2>
            <p className="text-muted-foreground">
              Discover our range of luxurious services designed to enhance your natural beauty.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {services.slice(0, 8).map((service, index) => (
              <motion.div
                key={service.id}
                variants={fadeInUp}
                className="glass-card-hover group rounded-2xl overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={index < 4 ? customGalleryImages[index] : service.image}
                    alt={service.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-serif font-semibold text-lg text-plum mb-2">{service.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{service.description}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-rose-gold">₹{service.price.toLocaleString()}</span>
                      <span className="text-sm text-muted-foreground ml-2">/ {service.duration}</span>
                    </div>
                    <Link to="/book">
                      <Button variant="blush" size="sm">
                        Book
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/services">
              <Button variant="luxury" size="lg">
                View All Services
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <span className="text-rose-gold font-medium">Special Offers</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-plum mt-2 mb-4">
              Bridal & Party Packages
            </h2>
            <p className="text-muted-foreground">
              Complete beauty solutions for your special occasions.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card-hover rounded-3xl overflow-hidden"
              >
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={index === 0 ? bridalImage : pkg.image}
                    alt={pkg.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-plum/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-3xl font-bold text-plum-foreground">₹{pkg.price.toLocaleString()}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-serif font-bold text-plum mb-2">{pkg.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{pkg.description}</p>
                  <div className="space-y-2 mb-6">
                    {pkg.includes.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <Star className="w-4 h-4 text-rose-gold" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                  <Link to="/book">
                    <Button variant="luxury" className="w-full">
                      Book This Package
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-plum text-plum-foreground">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <span className="text-rose-gold font-medium">Why Glamour?</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2 mb-4">
              The Glamour Difference
            </h2>
            <p className="text-plum-foreground/80">
              What makes us the preferred choice for beauty enthusiasts.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Award, title: 'Certified Experts', desc: 'Trained professionals with years of experience' },
              { icon: Heart, title: 'Premium Products', desc: 'Only the finest international beauty brands' },
              { icon: Shield, title: 'Hygiene First', desc: 'Sterilized tools and pristine environment' },
              { icon: Clock, title: 'Personalized Care', desc: 'Treatments tailored to your unique needs' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-plum-foreground/10 flex items-center justify-center transition-all duration-300 group-hover:bg-rose-gold/20 group-hover:scale-110">
                  <item.icon className="w-10 h-10 text-rose-gold" />
                </div>
                <h3 className="text-xl font-serif font-semibold mb-3">{item.title}</h3>
                <p className="text-plum-foreground/70">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Gallery Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <span className="text-rose-gold font-medium">Our Work</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-plum mt-2 mb-4">
              Beauty Gallery
            </h2>
            <p className="text-muted-foreground">
              A glimpse into our artistry and the transformations we create.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[heroImage, bridalImage, hairImage, facialImage, ...customGalleryImages].slice(0, 8).map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`relative overflow-hidden rounded-2xl ${
                  index === 0 || index === 5 ? 'row-span-2' : ''
                }`}
              >
                <img
                  src={img}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover aspect-square hover:scale-110 transition-transform duration-500"
                />
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/gallery">
              <Button variant="luxury-outline" size="lg">
                View Full Gallery
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 gradient-rose">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-plum mb-6">
              Ready to Glow?
            </h2>
            <p className="text-lg text-plum/80 mb-10">
              Book your appointment today and let us unveil your most beautiful self.
            </p>
            <Link to="/book">
              <Button variant="luxury" size="xl" className="gap-2">
                Book Your Appointment
                <Sparkles className="w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;