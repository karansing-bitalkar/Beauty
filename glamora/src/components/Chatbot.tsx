import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Sparkles, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { services, packages } from '@/data/services';
import { useAuth } from '@/contexts/AuthContext';
import { useBooking } from '@/contexts/BookingContext';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const quickReplies = [
  "What services do you offer?",
  "What are your prices?",
  "Bridal packages?",
  "My booking status",
  "Working hours?",
];

const getResponse = (message: string, isAuthenticated: boolean, userBookings: any[]): string => {
  const lowerMessage = message.toLowerCase();

  // Service inquiries
  if (lowerMessage.includes('service') || lowerMessage.includes('offer') || lowerMessage.includes('what do you')) {
    return `We offer a wide range of luxury beauty services:\n\n✨ **Facial Treatments** - Gold & Diamond facials\n💇 **Hair Services** - Styling, coloring, highlights\n💄 **Bridal Makeup** - Complete bridal packages\n🌸 **Waxing** - Full body waxing\n💅 **Nail Services** - Manicure & Pedicure\n\nWould you like to know the prices for any specific service?`;
  }

  // Price inquiries
  if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('how much') || lowerMessage.includes('rate')) {
    const serviceList = services.slice(0, 5).map(s => `• ${s.name}: ₹${s.price.toLocaleString()}`).join('\n');
    return `Here are our popular service prices:\n\n${serviceList}\n\nWant me to share package deals? They offer great value! 💝`;
  }

  // Bridal packages
  if (lowerMessage.includes('bridal') || lowerMessage.includes('wedding') || lowerMessage.includes('marriage')) {
    const bridalPkg = packages.find(p => p.name.toLowerCase().includes('bridal'));
    return `Congratulations on your upcoming wedding! 💒✨\n\n**${bridalPkg?.name}** - ₹${bridalPkg?.price.toLocaleString()}\n\nIncludes: ${bridalPkg?.includes.join(', ')}\n\nThis is our most popular package for brides! Would you like to book a consultation?`;
  }

  // Party/Festival packages
  if (lowerMessage.includes('party') || lowerMessage.includes('festival') || lowerMessage.includes('occasion')) {
    const partyPkg = packages.find(p => p.name.toLowerCase().includes('party'));
    const festivalPkg = packages.find(p => p.name.toLowerCase().includes('festival'));
    return `We have special packages for celebrations! 🎉\n\n**${partyPkg?.name}** - ₹${partyPkg?.price.toLocaleString()}\n**${festivalPkg?.name}** - ₹${festivalPkg?.price.toLocaleString()}\n\nPerfect for looking glamorous at any event!`;
  }

  // Booking status
  if (lowerMessage.includes('booking') || lowerMessage.includes('appointment') || lowerMessage.includes('status')) {
    if (!isAuthenticated) {
      return "Please log in to check your booking status. You can login from the top menu! 🔐";
    }
    if (userBookings.length === 0) {
      return "You don't have any bookings yet. Would you like me to help you book an appointment? 📅";
    }
    const latestBooking = userBookings[userBookings.length - 1];
    return `Your latest booking:\n\n📋 **${latestBooking.serviceName}**\n📅 Date: ${new Date(latestBooking.date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}\n⏰ Time: ${latestBooking.time}\n📊 Status: ${latestBooking.status.replace('-', ' ').toUpperCase()}\n\nNeed to make any changes?`;
  }

  // Timing/Hours
  if (lowerMessage.includes('time') || lowerMessage.includes('hour') || lowerMessage.includes('open') || lowerMessage.includes('when')) {
    return "🕐 **Our Working Hours:**\n\nMonday - Saturday: 10:00 AM - 8:00 PM\nSunday: 11:00 AM - 6:00 PM\n\nWe recommend booking in advance to ensure your preferred time slot!";
  }

  // Location
  if (lowerMessage.includes('location') || lowerMessage.includes('address') || lowerMessage.includes('where')) {
    return "📍 **Find Us At:**\n\n123 Beauty Lane, Connaught Place\nNew Delhi - 110001\n\n📞 +91 98765 43210\n\nWe're conveniently located in the heart of Delhi!";
  }

  // Facial
  if (lowerMessage.includes('facial')) {
    const facials = services.filter(s => s.category === 'facial');
    return `Our facial treatments:\n\n${facials.map(f => `✨ **${f.name}** - ₹${f.price.toLocaleString()} (${f.duration})`).join('\n')}\n\nAll facials include deep cleansing, massage, and premium products!`;
  }

  // Hair
  if (lowerMessage.includes('hair')) {
    const hairServices = services.filter(s => s.category === 'hair');
    return `Our hair services:\n\n${hairServices.map(h => `💇 **${h.name}** - ₹${h.price.toLocaleString()} (${h.duration})`).join('\n')}\n\nWe use only premium international products!`;
  }

  // Hello/Hi
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage === 'hey') {
    return "Hello beautiful! 💕 Welcome to Glamour Beauty Parlour!\n\nHow can I help you today? You can ask me about:\n• Our services & prices\n• Bridal & party packages\n• Your booking status\n• Working hours & location";
  }

  // Thank you
  if (lowerMessage.includes('thank')) {
    return "You're most welcome! 💝 It was my pleasure helping you.\n\nIs there anything else I can assist you with? We'd love to see you at Glamour soon! ✨";
  }

  // Book
  if (lowerMessage.includes('book') && !lowerMessage.includes('booking')) {
    return "I'd love to help you book an appointment! 📅\n\nYou can:\n1. Click 'Book Now' in the menu\n2. Or visit our Services page to explore all options first\n\nWould you like to know about any specific service before booking?";
  }

  // Default response
  return "I'm here to help with all your beauty queries! 💄✨\n\nYou can ask me about:\n• Services & pricing\n• Bridal/party packages\n• Booking status\n• Location & hours\n\nOr click one of the quick replies below!";
};

export const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello gorgeous! 💕 I'm your Glamour Beauty Assistant. How can I help you today?",
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { isAuthenticated, user } = useAuth();
  const { getUserBookings } = useBooking();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (text: string = input) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      isBot: false,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // Simulate typing delay
    setTimeout(() => {
      const userBookings = user ? getUserBookings(user.id) : [];
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getResponse(text, isAuthenticated, userBookings),
        isBot: true,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botResponse]);
    }, 800);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: 'spring' }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-r from-plum to-rose-gold shadow-lg flex items-center justify-center hover:scale-110 transition-transform ${isOpen ? 'hidden' : ''}`}
      >
        <MessageCircle className="w-6 h-6 text-plum-foreground" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-blush rounded-full animate-pulse" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-48px)] h-[600px] max-h-[calc(100vh-120px)] glass-card rounded-3xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="gradient-plum p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-plum-foreground/20 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-plum-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-plum-foreground">Glamour Assistant</h3>
                  <p className="text-xs text-plum-foreground/70">Always here to help ✨</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full hover:bg-plum-foreground/10 transition-colors"
              >
                <X className="w-5 h-5 text-plum-foreground" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`flex gap-2 max-w-[85%] ${message.isBot ? '' : 'flex-row-reverse'}`}>
                    <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
                      message.isBot ? 'bg-blush' : 'bg-plum'
                    }`}>
                      {message.isBot ? (
                        <Sparkles className="w-4 h-4 text-plum" />
                      ) : (
                        <User className="w-4 h-4 text-plum-foreground" />
                      )}
                    </div>
                    <div className={`p-3 rounded-2xl ${
                      message.isBot 
                        ? 'bg-muted rounded-tl-sm' 
                        : 'bg-plum text-plum-foreground rounded-tr-sm'
                    }`}>
                      <p className="text-sm whitespace-pre-line">{message.text}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            <div className="px-4 py-2 flex gap-2 overflow-x-auto scrollbar-hide">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  onClick={() => handleSend(reply)}
                  className="flex-shrink-0 px-3 py-1.5 text-xs rounded-full bg-blush/50 text-plum hover:bg-blush transition-colors"
                >
                  {reply}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-border">
              <div className="flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me anything..."
                  className="flex-1 rounded-full"
                />
                <Button
                  onClick={() => handleSend()}
                  variant="luxury"
                  size="icon"
                  className="rounded-full"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};