import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";

const UIContext = createContext(null);

export const UIProvider = ({ children }) => {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [project, setProject] = useState(null);

  const openBooking = useCallback((source = "unknown") => {
    trackEvent("open_booking", { source });
    setBookingOpen(true);
  }, []);

  useEffect(() => {
    const lenis = window.__lenis;
    if (!lenis) return undefined;
    if (bookingOpen || project) lenis.stop();
    else lenis.start();
    return undefined;
  }, [bookingOpen, project]);

  return (
    <UIContext.Provider value={{ bookingOpen, setBookingOpen, openBooking, project, setProject }}>
      {children}
    </UIContext.Provider>
  );
};

export const useUI = () => useContext(UIContext);
