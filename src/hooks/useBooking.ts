import { createContext, useContext } from 'react';

export interface BookingPreset {
  track?: string;
  slot?: string;
}

export const BookingContext = createContext<(preset?: BookingPreset) => void>(() => {});
export const useBooking = () => useContext(BookingContext);
