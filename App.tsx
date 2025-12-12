import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import MobileNav from './components/MobileNav';
import Home from './pages/Home';
import Explore from './pages/Explore';
import ClubDetails from './pages/ClubDetails';
import MyReservations from './pages/MyReservations';
import Favorites from './pages/Favorites';
import Profile from './pages/Profile';
import Terms from './pages/Terms';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    // Scroll the main container, not window, because we are in a simulated mobile view
    const mainContainer = document.getElementById('app-container');
    if (mainContainer) mainContainer.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      {/* Outer background for Desktop */}
      <div className="min-h-screen bg-[#e2e8f0] flex items-center justify-center md:py-8 font-sans text-slate-900 selection:bg-primary-100 selection:text-primary-900">
        
        {/* Mobile Device Simulator Container */}
        <div className="w-full md:max-w-[412px] h-[100dvh] md:h-[850px] bg-slate-50 md:rounded-[3rem] shadow-2xl relative overflow-hidden flex flex-col border-[8px] border-slate-900">
          
          {/* Main Scrollable Area */}
          <main id="app-container" className="flex-1 overflow-y-auto no-scrollbar scroll-smooth relative bg-slate-50">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/club/:id" element={<ClubDetails />} />
              <Route path="/reservations" element={<MyReservations />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/terms" element={<Terms />} />
            </Routes>
          </main>

          {/* Floating Mobile Nav - Positioned absolutely inside the container */}
          <MobileNav />
        </div>
      </div>
    </Router>
  );
};

export default App;