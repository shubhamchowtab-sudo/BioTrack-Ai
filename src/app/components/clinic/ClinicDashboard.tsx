import { Routes, Route, Navigate } from 'react-router';
import { Home, FileText, Package, BarChart3 } from 'lucide-react';
import BottomNav from '../BottomNav';
import ClinicHome from './ClinicHome';
import WasteReporting from './WasteReporting';
import PickupStatus from './PickupStatus';
import ClinicAnalytics from './ClinicAnalytics';

export default function ClinicDashboard() {
  const navItems = [
    { to: '/clinic/home', icon: Home, label: 'Home' },
    { to: '/clinic/report', icon: FileText, label: 'Report' },
    { to: '/clinic/pickup', icon: Package, label: 'Pickup' },
    { to: '/clinic/analytics', icon: BarChart3, label: 'Analytics' }
  ];

  return (
    <div className="size-full flex flex-col">
      <div className="flex-1 overflow-auto pb-20">
        <Routes>
          <Route index element={<Navigate to="/clinic/home" replace />} />
          <Route path="home" element={<ClinicHome />} />
          <Route path="report" element={<WasteReporting />} />
          <Route path="pickup" element={<PickupStatus />} />
          <Route path="analytics" element={<ClinicAnalytics />} />
        </Routes>
      </div>
      <BottomNav items={navItems} />
    </div>
  );
}
