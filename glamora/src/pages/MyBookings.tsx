import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, CheckCircle, Circle, Loader2 } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useAuth } from '@/contexts/AuthContext';
import { useBooking, Booking } from '@/contexts/BookingContext';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const getStatusColor = (status: Booking['status']) => {
  switch (status) {
    case 'booked':
      return 'bg-blue-500';
    case 'in-progress':
      return 'bg-amber-500';
    case 'completed':
      return 'bg-emerald-500';
    default:
      return 'bg-muted';
  }
};

const getStatusLabel = (status: Booking['status']) => {
  switch (status) {
    case 'booked':
      return 'Booked';
    case 'in-progress':
      return 'In Progress';
    case 'completed':
      return 'Completed';
    default:
      return status;
  }
};

const StatusTimeline = ({ status }: { status: Booking['status'] }) => {
  const steps = [
    { key: 'booked', label: 'Booked', icon: CheckCircle },
    { key: 'in-progress', label: 'In Progress', icon: Loader2 },
    { key: 'completed', label: 'Completed', icon: CheckCircle },
  ];

  const currentIndex = steps.findIndex(s => s.key === status);

  return (
    <div className="flex items-center gap-2">
      {steps.map((step, index) => {
        const isCompleted = index <= currentIndex;
        const isCurrent = index === currentIndex;
        
        return (
          <div key={step.key} className="flex items-center">
            <div className={`flex items-center gap-1.5 ${isCompleted ? 'text-rose-gold' : 'text-muted-foreground'}`}>
              {isCompleted ? (
                <CheckCircle className={`w-4 h-4 ${isCurrent && status === 'in-progress' ? 'animate-pulse' : ''}`} />
              ) : (
                <Circle className="w-4 h-4" />
              )}
              <span className="text-xs font-medium hidden sm:block">{step.label}</span>
            </div>
            {index < steps.length - 1 && (
              <div className={`w-8 h-0.5 mx-2 ${index < currentIndex ? 'bg-rose-gold' : 'bg-muted'}`} />
            )}
          </div>
        );
      })}
    </div>
  );
};

const MyBookings = () => {
  const { isAuthenticated, user } = useAuth();
  const { getUserBookings } = useBooking();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated || !user) {
    return null;
  }

  const bookings = getUserBookings(user.id);
  const upcomingBookings = bookings.filter(b => b.status !== 'completed');
  const pastBookings = bookings.filter(b => b.status === 'completed');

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
            <span className="text-rose-gold font-medium">Your Appointments</span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-plum mt-2 mb-4">
              My Bookings
            </h1>
            <p className="text-muted-foreground">
              View and manage all your beauty appointments in one place.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Bookings List */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          {bookings.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-blush/50 flex items-center justify-center">
                <Calendar className="w-12 h-12 text-rose-gold" />
              </div>
              <h2 className="text-2xl font-serif font-bold text-plum mb-3">No Bookings Yet</h2>
              <p className="text-muted-foreground mb-6">
                You haven't booked any appointments yet. Start your beauty journey today!
              </p>
              <Link to="/book">
                <Button variant="luxury" size="lg">
                  Book Your First Appointment
                </Button>
              </Link>
            </motion.div>
          ) : (
            <div className="space-y-8">
              {/* Upcoming Bookings */}
              {upcomingBookings.length > 0 && (
                <div>
                  <h2 className="text-xl font-serif font-bold text-plum mb-4">Upcoming Appointments</h2>
                  <div className="space-y-4">
                    {upcomingBookings.map((booking, index) => (
                      <motion.div
                        key={booking.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="glass-card p-6 rounded-2xl"
                      >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className={`px-2 py-0.5 rounded-full text-xs font-medium text-white ${getStatusColor(booking.status)}`}>
                                {getStatusLabel(booking.status)}
                              </span>
                            </div>
                            <h3 className="text-lg font-serif font-semibold text-plum mb-2">
                              {booking.serviceName}
                            </h3>
                            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                              <div className="flex items-center gap-1.5">
                                <Calendar className="w-4 h-4" />
                                {new Date(booking.date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}
                              </div>
                              <div className="flex items-center gap-1.5">
                                <Clock className="w-4 h-4" />
                                {booking.time}
                              </div>
                              <div className="flex items-center gap-1.5">
                                <MapPin className="w-4 h-4" />
                                Glamour Beauty Parlour
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-rose-gold mb-2">
                              ₹{booking.servicePrice.toLocaleString()}
                            </div>
                            <StatusTimeline status={booking.status} />
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Past Bookings */}
              {pastBookings.length > 0 && (
                <div>
                  <h2 className="text-xl font-serif font-bold text-plum mb-4">Past Appointments</h2>
                  <div className="space-y-4">
                    {pastBookings.map((booking, index) => (
                      <motion.div
                        key={booking.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="glass-card p-6 rounded-2xl opacity-80"
                      >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="px-2 py-0.5 rounded-full text-xs font-medium text-white bg-emerald-500">
                                Completed
                              </span>
                            </div>
                            <h3 className="text-lg font-serif font-semibold text-plum mb-2">
                              {booking.serviceName}
                            </h3>
                            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                              <div className="flex items-center gap-1.5">
                                <Calendar className="w-4 h-4" />
                                {new Date(booking.date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}
                              </div>
                              <div className="flex items-center gap-1.5">
                                <Clock className="w-4 h-4" />
                                {booking.time}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-xl font-bold text-muted-foreground">
                              ₹{booking.servicePrice.toLocaleString()}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MyBookings;