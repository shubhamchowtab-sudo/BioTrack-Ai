import { Routes, Route, Navigate } from 'react-router';
import { LayoutGrid, Users, MapPin, Truck } from 'lucide-react';
import BottomNav from '../BottomNav';
import CollectionHome from './CollectionHome';
import DriverTracking from './DriverTracking';
import RouteManagement from './RouteManagement';
import VehicleMonitoring from './VehicleMonitoring';

export default function CollectionDashboard() {
  const navItems = [
    { to: '/collection/home', icon: LayoutGrid, label: 'Operations' },
    { to: '/collection/drivers', icon: Users, label: 'Drivers' },
    { to: '/collection/routes', icon: MapPin, label: 'Routes' },
    { to: '/collection/vehicles', icon: Truck, label: 'Vehicles' }
  ];

  return (
    <div className="size-full flex flex-col">
      <div className="flex-1 overflow-auto pb-20">
        <Routes>
          <Route index element={<Navigate to="/collection/home" replace />} />
          <Route path="home" element={<CollectionHome />} />
          <Route path="drivers" element={<DriverTracking />} />
          <Route path="routes" element={<RouteManagement />} />
          <Route path="vehicles" element={<VehicleMonitoring />} />
        </Routes>
      </div>
      <BottomNav items={navItems} />
    </div>
  );
}
