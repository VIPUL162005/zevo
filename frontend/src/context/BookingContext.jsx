import { createContext, useContext, useState } from 'react';

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [selectedCar, setSelectedCar] = useState(null);
  const [bookingDates, setBookingDates] = useState({ pickup: '', dropoff: '' });
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropoffLocation, setDropoffLocation] = useState('');
  const [addons, setAddons] = useState({
    gps: false,
    insurance: false,
    driver: false,
    childSeat: false,
  });

  const addonPrices = {
    gps: 200,
    insurance: 500,
    driver: 800,
    childSeat: 150,
  };

  const getDays = () => {
    if (!bookingDates.pickup || !bookingDates.dropoff) return 0;
    const d1 = new Date(bookingDates.pickup);
    const d2 = new Date(bookingDates.dropoff);
    const diff = Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  };

  const getBasePrice = () => {
    if (!selectedCar) return 0;
    return selectedCar.pricePerDay * getDays();
  };

  const getAddonTotal = () => {
    const days = getDays();
    return Object.entries(addons).reduce((sum, [key, val]) => {
      return val ? sum + addonPrices[key] * days : sum;
    }, 0);
  };

  const getTaxes = () => Math.round(getBasePrice() * 0.18);

  const getTotal = () => getBasePrice() + getAddonTotal() + getTaxes();

  const toggleAddon = (key) => {
    setAddons(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const resetBooking = () => {
    setSelectedCar(null);
    setBookingDates({ pickup: '', dropoff: '' });
    setPickupLocation('');
    setDropoffLocation('');
    setAddons({ gps: false, insurance: false, driver: false, childSeat: false });
  };

  return (
    <BookingContext.Provider value={{
      selectedCar, setSelectedCar,
      bookingDates, setBookingDates,
      pickupLocation, setPickupLocation,
      dropoffLocation, setDropoffLocation,
      addons, toggleAddon, addonPrices,
      getDays, getBasePrice, getAddonTotal, getTaxes, getTotal,
      resetBooking,
    }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  return useContext(BookingContext);
}
