import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { Toaster } from 'sonner';
import theme from './styles/theme';
import GlobalStyles from './styles/GlobalStyles';

// Components
import Navigation from './components/Navigation';

// Sections
import Hero from './sections/Hero';
import EmailSubscription from './sections/EmailSubscription';
import MissionStatement from './sections/MissionStatement';
import HowItWorks from './sections/HowItWorks';
import SponsorshipTiers from './sections/SponsorshipTiers';
import SocialProof from './sections/SocialProof';
import FAQAccordion from './sections/FAQAccordion';
import FinalCTA from './sections/FinalCTA';
import Footer from './sections/Footer';

// Legal Pages
import TermsOfService from './pages/TermsOfService';
import PrivacyPolicy from './pages/PrivacyPolicy';
import RefundPolicy from './pages/RefundPolicy';

// Landing Page Component
const LandingPage = () => {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <EmailSubscription />
        <MissionStatement />
        <HowItWorks />
        <SponsorshipTiers />
        <SocialProof />
        <FAQAccordion />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
};

/**
 * Honest Need - Landing Page & Legal Pages
 * 
 * A high-converting landing page that captures email subscribers
 * and generates early revenue through sponsorship tiers.
 * Includes legal pages for Stripe compliance.
 * 
 * Features:
 * - Email subscription form with validation
 * - Three sponsorship tiers
 * - Mission statement and how it works sections
 * - Testimonials and social proof
 * - FAQ accordion
 * - Fully responsive design
 * - Smooth animations with Framer Motion
 * - WCAG 2.1 AA accessibility compliance
 * - Stripe-ready with legal pages
 */
function App() {
  return (
    <Router>
      <ThemeProvider theme={theme}>
        <GlobalStyles />
        <Toaster 
          position="top-center" 
          richColors 
          closeButton
          toastOptions={{
            style: {
              fontFamily: theme.typography.fontFamily.body,
            },
          }}
        />
        
        <div className="app">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/refund-policy" element={<RefundPolicy />} />
          </Routes>
        </div>
      </ThemeProvider>
    </Router>
  );
}

export default App;
