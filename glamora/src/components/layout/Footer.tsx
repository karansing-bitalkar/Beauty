import { Link } from 'react-router-dom';
import { Sparkles, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-plum text-plum-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <Sparkles className="w-8 h-8 text-rose-gold" />
              <span className="text-2xl font-serif font-semibold">Glamour</span>
            </Link>
            <p className="text-plum-foreground/80 text-sm leading-relaxed">
              Experience luxury beauty services in a serene and elegant environment. 
              Your beauty is our passion.
            </p>
            <div className="flex gap-4 pt-2">
              <a
                href="#"
                className="p-2 rounded-full bg-plum-foreground/10 hover:bg-rose-gold/20 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-plum-foreground/10 hover:bg-rose-gold/20 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-plum-foreground/10 hover:bg-rose-gold/20 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {['Home', 'About', 'Services', 'Gallery', 'Book Now', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    to={item === 'Home' ? '/' : item === 'Book Now' ? '/book' : `/${item.toLowerCase()}`}
                    className="text-plum-foreground/80 hover:text-rose-gold transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-4">Our Services</h3>
            <ul className="space-y-3">
              {['Facial Treatments', 'Hair Styling', 'Bridal Makeup', 'Waxing', 'Manicure & Pedicure', 'Special Packages'].map((item) => (
                <li key={item}>
                  <Link
                    to="/services"
                    className="text-plum-foreground/80 hover:text-rose-gold transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-rose-gold flex-shrink-0 mt-0.5" />
                <span className="text-plum-foreground/80 text-sm">
                  123 Beauty Lane, Connaught Place,<br />New Delhi - 110001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-rose-gold" />
                <a href="tel:+919876543210" className="text-plum-foreground/80 hover:text-rose-gold text-sm">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-rose-gold" />
                <a href="mailto:hello@glamour.com" className="text-plum-foreground/80 hover:text-rose-gold text-sm">
                  hello@glamour.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-plum-foreground/20 text-center">
          <p className="text-plum-foreground/60 text-sm">
            © {new Date().getFullYear()} Glamour Beauty Parlour. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};