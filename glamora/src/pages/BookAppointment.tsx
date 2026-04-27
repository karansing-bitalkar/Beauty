import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, ChevronRight, ChevronLeft, Check, User, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { services, packages } from '@/data/services';
import { useAuth } from '@/contexts/AuthContext';
import { useBooking } from '@/contexts/BookingContext';
import { useToast } from '@/hooks/use-toast';

const timeSlots = [
  '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', 
  '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'
];

const allServices = [
  ...services,
  ...packages.map(p => ({
    id: p.id,
    name: p.name,
    price: p.price,
    duration: p.duration,
    description: p.description,
    category: 'package' as const,
    image: p.image,
  }))
];

const BookAppointment = () => {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<typeof allServices[0] | null>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [customerDetails, setCustomerDetails] = useState({ name: '', phone: '', email: '' });
  
  const { isAuthenticated, user } = useAuth();
  const { addBooking } = useBooking();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Get next 14 days
  const getAvailableDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const handleBooking = () => {
    if (!isAuthenticated) {
      toast({
        title: "Login Required",
        description: "Please login to book an appointment.",
        variant: "destructive",
      });
      navigate('/login');
      return;
    }

    if (!selectedService || !selectedDate || !selectedTime) {
      toast({
        title: "Incomplete Details",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    addBooking({
      userId: user!.id,
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      servicePrice: selectedService.price,
      date: selectedDate,
      time: selectedTime,
      customerName: customerDetails.name || user!.name,
      customerPhone: customerDetails.phone || user!.phone,
      customerEmail: customerDetails.email || user!.email,
    });

    toast({
      title: "Booking Confirmed!",
      description: `Your appointment for ${selectedService.name} has been booked.`,
    });

    navigate('/my-bookings');
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
  };

  const getDateString = (date: Date) => {
    return date.toISOString().split('T')[0];
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-8 bg-[var(--gradient-hero)]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <span className="text-rose-gold font-medium">Book Your Visit</span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-plum mt-2 mb-4">
              Book Appointment
            </h1>
            <p className="text-muted-foreground">
              Select your preferred service, date, and time for your beauty session.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Progress Steps */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-4 md:gap-8">
            {[
              { num: 1, label: 'Select Service' },
              { num: 2, label: 'Pick Date & Time' },
              { num: 3, label: 'Your Details' },
              { num: 4, label: 'Confirm' },
            ].map((s, i) => (
              <div key={s.num} className="flex items-center">
                <div className={`flex items-center gap-2 ${step >= s.num ? 'text-plum' : 'text-muted-foreground'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step > s.num ? 'bg-rose-gold text-plum-foreground' : 
                    step === s.num ? 'bg-plum text-plum-foreground' : 'bg-muted'
                  }`}>
                    {step > s.num ? <Check className="w-4 h-4" /> : s.num}
                  </div>
                  <span className="hidden md:block text-sm font-medium">{s.label}</span>
                </div>
                {i < 3 && <ChevronRight className="w-5 h-5 mx-2 text-muted-foreground hidden md:block" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Step 1: Select Service */}
            {step === 1 && (
              <div>
                <h2 className="text-2xl font-serif font-bold text-plum mb-6">Choose Your Service</h2>
                <div className="grid sm:grid-cols-2 gap-4 max-h-[60vh] overflow-y-auto pr-2">
                  {allServices.map((service) => (
                    <div
                      key={service.id}
                      onClick={() => setSelectedService(service)}
                      className={`glass-card p-4 rounded-xl cursor-pointer transition-all ${
                        selectedService?.id === service.id 
                          ? 'ring-2 ring-rose-gold bg-blush/20' 
                          : 'hover:bg-accent/50'
                      }`}
                    >
                      <div className="flex gap-4">
                        <img
                          src={service.image}
                          alt={service.name}
                          className="w-20 h-20 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-plum">{service.name}</h3>
                          <p className="text-sm text-muted-foreground">{service.duration}</p>
                          <p className="text-lg font-bold text-rose-gold mt-1">₹{service.price.toLocaleString()}</p>
                        </div>
                        {selectedService?.id === service.id && (
                          <Check className="w-5 h-5 text-rose-gold" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Pick Date & Time */}
            {step === 2 && (
              <div>
                <h2 className="text-2xl font-serif font-bold text-plum mb-6">Pick Date & Time</h2>
                
                <div className="mb-8">
                  <Label className="text-lg mb-3 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-rose-gold" />
                    Select Date
                  </Label>
                  <div className="flex gap-3 overflow-x-auto pb-4">
                    {getAvailableDates().map((date) => (
                      <button
                        key={getDateString(date)}
                        onClick={() => setSelectedDate(getDateString(date))}
                        className={`flex-shrink-0 p-4 rounded-xl text-center transition-all ${
                          selectedDate === getDateString(date)
                            ? 'bg-plum text-plum-foreground'
                            : 'glass-card hover:bg-accent/50'
                        }`}
                      >
                        <div className="text-xs font-medium">{date.toLocaleDateString('en-IN', { weekday: 'short' })}</div>
                        <div className="text-2xl font-bold">{date.getDate()}</div>
                        <div className="text-xs">{date.toLocaleDateString('en-IN', { month: 'short' })}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-lg mb-3 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-rose-gold" />
                    Select Time
                  </Label>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`p-3 rounded-xl text-sm font-medium transition-all ${
                          selectedTime === time
                            ? 'bg-plum text-plum-foreground'
                            : 'glass-card hover:bg-accent/50'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Customer Details */}
            {step === 3 && (
              <div>
                <h2 className="text-2xl font-serif font-bold text-plum mb-6">Your Details</h2>
                <div className="glass-card p-6 rounded-2xl space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="name"
                        placeholder={user?.name || "Your name"}
                        value={customerDetails.name}
                        onChange={(e) => setCustomerDetails({...customerDetails, name: e.target.value})}
                        className="pl-10 h-12"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="phone"
                        placeholder={user?.phone || "+91 98765 43210"}
                        value={customerDetails.phone}
                        onChange={(e) => setCustomerDetails({...customerDetails, phone: e.target.value})}
                        className="pl-10 h-12"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="email"
                        type="email"
                        placeholder={user?.email || "you@example.com"}
                        value={customerDetails.email}
                        onChange={(e) => setCustomerDetails({...customerDetails, email: e.target.value})}
                        className="pl-10 h-12"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Confirm */}
            {step === 4 && (
              <div>
                <h2 className="text-2xl font-serif font-bold text-plum mb-6">Confirm Booking</h2>
                <div className="glass-card p-6 rounded-2xl">
                  <h3 className="text-lg font-semibold text-plum mb-4">Booking Summary</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between py-3 border-b border-border">
                      <span className="text-muted-foreground">Service</span>
                      <span className="font-medium text-plum">{selectedService?.name}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-border">
                      <span className="text-muted-foreground">Date</span>
                      <span className="font-medium">{selectedDate && new Date(selectedDate).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-border">
                      <span className="text-muted-foreground">Time</span>
                      <span className="font-medium">{selectedTime}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-border">
                      <span className="text-muted-foreground">Duration</span>
                      <span className="font-medium">{selectedService?.duration}</span>
                    </div>
                    <div className="flex justify-between py-3">
                      <span className="text-lg font-semibold text-plum">Total Amount</span>
                      <span className="text-2xl font-bold text-rose-gold">₹{selectedService?.price.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {!isAuthenticated && (
                  <div className="mt-4 p-4 bg-blush/30 rounded-xl border border-blush">
                    <p className="text-sm text-plum text-center">
                      Please <a href="/login" className="font-semibold text-rose-gold hover:underline">login</a> or <a href="/register" className="font-semibold text-rose-gold hover:underline">register</a> to complete your booking.
                    </p>
                  </div>
                )}
              </div>
            )}
          </motion.div>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={() => setStep(step - 1)}
              disabled={step === 1}
              className="gap-2"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </Button>
            
            {step < 4 ? (
              <Button
                variant="luxury"
                onClick={() => setStep(step + 1)}
                disabled={
                  (step === 1 && !selectedService) ||
                  (step === 2 && (!selectedDate || !selectedTime))
                }
                className="gap-2"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button
                variant="luxury"
                onClick={handleBooking}
                className="gap-2"
              >
                Confirm Booking
                <Check className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BookAppointment;