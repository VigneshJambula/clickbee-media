import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Toaster } from "sonner";
import { UIProvider } from "@/context/UIContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BookingModal } from "@/components/layout/BookingModal";
import { ProjectLightbox } from "@/components/layout/ProjectLightbox";
import { WhatsAppPill } from "@/components/layout/WhatsApp";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { SmoothScroll, ScrollToTop, SpotlightTracker } from "@/components/layout/SmoothScroll";
import HomePage from "@/pages/Home";
import AboutPage from "@/pages/About";
import WhyUsPage from "@/pages/WhyUs";
import ServicesPage from "@/pages/Services";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <UIProvider>
          <SmoothScroll />
          <ScrollToTop />
          <SpotlightTracker />
          <div className="grain" aria-hidden />
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/why-us" element={<WhyUsPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
          <BookingModal />
          <ProjectLightbox />
          <WhatsAppPill />
          <CookieConsent />
          <Toaster theme="dark" position="top-center" toastOptions={{ style: { background: "#111", border: "1px solid rgba(255,184,0,0.35)", color: "#fff" } }} />
        </UIProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
