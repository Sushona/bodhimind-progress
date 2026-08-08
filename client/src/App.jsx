// client/src/App.jsx
/**
 * Bodhi Trail - Main Application
 * @module App
 */

import React, { Suspense, lazy, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import './index.css';

// Layout Components
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import ScrollProgress from './components/common/ScrollProgress';
import Loader from './components/common/Loader';
import LoadingScreen from './components/common/LoadingScreen';

// Pages - Lazy loaded for better performance
// OPTIMIZATION: We import Landing immediately so it loads alongside the page. 
// We lazy load the auth pages since they are rarely the first page a user sees.
import Landing from './pages/Landing'; 
const Login = lazy(() => import('./pages/Login'));
const Signup = lazy(() => import('./pages/Signup'));
// --- NEW IMPORT ---
const RegisterInstitution = lazy(() => import('./pages/RegisterInstitution'));
const ProgressPage = lazy(() => import('./pages/ProgressPage'));

function AppContent() {
  const location = useLocation();

  // FIXED: Used a function in useState so it only calculates once on mount
  const [showIntro, setShowIntro] = useState(() => {
    return location.pathname === '/' && !sessionStorage.getItem('bodhiIntroSeen');
  });

  const handleIntroComplete = () => {
    sessionStorage.setItem('bodhiIntroSeen', 'true');
    setShowIntro(false);
  };

  // --- UPDATED: Added '/register-institution' to the list ---
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup' || location.pathname === '/register-institution';


  return (
    <>
      {showIntro && <LoadingScreen onComplete={handleIntroComplete} />}
      <div className="app-container min-h-screen flex flex-col bg-[#0D1B2A]">
        {/* Only show ScrollProgress and Navbar on non-auth pages */}
        {!isAuthPage && (
          <>
            <ScrollProgress />
            <Navbar />
          </>
        )}
        
        <main className="grow">
          {/* FIXED: Removed non-standard minDisplayTime prop. 
              If you want a delay, handle it inside Loader.jsx or wrap it in a component. */}
          <Suspense fallback={<Loader fullScreen />}>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              {/* --- NEW ROUTE --- */}
              <Route path="/register-institution" element={<RegisterInstitution />} />
              <Route path="/progress" element={<ProgressPage />} />
            </Routes>
          </Suspense>
        </main>
        
        {/* Only show Footer on non-auth pages */}
        {!isAuthPage && <Footer />}
      </div>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;