import { createContext, useContext } from 'react';

export interface BookingPreset {
  /** 'course' opens the adult course enquiry; the default is the child's free trial form. */
  kind?: 'trial' | 'course' | 'enrol';
  subject?: string;
  track?: string;
  slot?: string;
  course?: string;
}

export const BookingContext = createContext<(preset?: BookingPreset) => void>(() => {});
export const useBooking = () => useContext(BookingContext);
