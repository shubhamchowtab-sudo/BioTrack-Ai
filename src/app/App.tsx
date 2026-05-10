import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { useState, useEffect } from 'react';
import SplashScreen from './components/SplashScreen';
import LoginScreen from './components/LoginScreen';
import ClinicDashboard from './components/clinic/ClinicDashboard';
import CollectionDashboard from './components/collection/CollectionDashboard';
import TreatmentDashboard from './components/treatment/TreatmentDashboard';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return <SplashScreen />;
  }

  if (!isAuthenticated) {
    return <LoginScreen onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <BrowserRouter>
      <div className="size-full bg-background overflow-hidden">
        <Routes>
          <Route path="/" element={<Navigate to="/clinic" replace />} />
          <Route path="/clinic/*" element={<ClinicDashboard />} />
          <Route path="/collection/*" element={<CollectionDashboard />} />
          <Route path="/treatment/*" element={<TreatmentDashboard />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
