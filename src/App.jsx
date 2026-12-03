import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import ScrollToTop from './components/ScrollToTop';

// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';

// Pages
import Home from './components/Home';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Pricing from './components/Pricing';
import About from './components/About';
import Contact from './components/Contact';
import Terms from './components/Terms';
import Privacy from './components/Privacy';
import BusinessLanding from './components/BusinessLanding';

function App() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const hostname = window.location.hostname.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  const preview = params.get('site');

  const isAlmostBaked =
    hostname === 'almostbakedco.shrived.online' ||
    hostname === 'www.almostbakedco.shrived.online' ||
    preview === 'almostbakedco';

  const isTirupati =
    hostname === 'tirupatienterprises.shrived.online' ||
    hostname === 'www.tirupatienterprises.shrived.online' ||
    preview === 'tirupati';

  useEffect(() => {
    if (isAlmostBaked) {
      document.title = 'Almost Baked Co. | Artisanal Bakery & Custom Bakes';
    } else if (isTirupati) {
      document.title = 'Tirupati Enterprises | Readymade Garments & Hosiery';
    } else {
      document.title = 'SHRIVEDH | Innovative Digital Solutions';
    }
  }, [isAlmostBaked, isTirupati]);

  if (isAlmostBaked) {
    return <BusinessLanding businessKey="almostbakedco" />;
  }

  if (isTirupati) {
    return <BusinessLanding businessKey="tirupati" />;
  }

  return (
    <Router>
      <ScrollToTop />

      <div className="font-sans text-gray-800 bg-white relative flex flex-col min-h-screen">
        <Navbar onOpenLogin={() => setIsLoginModalOpen(true)} />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        <Footer />

        <LoginModal
          isOpen={isLoginModalOpen}
          onClose={() => setIsLoginModalOpen(false)}
        />
      </div>
    </Router>
  );
}

export default App;