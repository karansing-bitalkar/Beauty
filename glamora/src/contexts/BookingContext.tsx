import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Booking {
  id: string;
  userId: string;
  serviceId: string;
  serviceName: string;
  servicePrice: number;
  date: string;
  time: string;
  status: 'booked' | 'in-progress' | 'completed';
  createdAt: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
}

interface BookingContextType {
  bookings: Booking[];
  addBooking: (booking: Omit<Booking, 'id' | 'createdAt' | 'status'>) => void;
  getUserBookings: (userId: string) => Booking[];
  updateBookingStatus: (bookingId: string, status: Booking['status']) => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider = ({ children }: { children: ReactNode }) => {
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    const storedBookings = localStorage.getItem('glamour_bookings');
    if (storedBookings) {
      setBookings(JSON.parse(storedBookings));
    }
  }, []);

  const addBooking = (booking: Omit<Booking, 'id' | 'createdAt' | 'status'>) => {
    const newBooking: Booking = {
      ...booking,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      status: 'booked',
    };
    
    const updatedBookings = [...bookings, newBooking];
    setBookings(updatedBookings);
    localStorage.setItem('glamour_bookings', JSON.stringify(updatedBookings));
  };

  const getUserBookings = (userId: string) => {
    return bookings.filter(b => b.userId === userId);
  };

  const updateBookingStatus = (bookingId: string, status: Booking['status']) => {
    const updatedBookings = bookings.map(b =>
      b.id === bookingId ? { ...b, status } : b
    );
    setBookings(updatedBookings);
    localStorage.setItem('glamour_bookings', JSON.stringify(updatedBookings));
  };

  return (
    <BookingContext.Provider value={{ bookings, addBooking, getUserBookings, updateBookingStatus }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};