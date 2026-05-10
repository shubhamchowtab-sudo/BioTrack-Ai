import { Routes, Route, Navigate } from 'react-router';
import { LayoutDashboard, PieChart, Gauge, FileText } from 'lucide-react';
import BottomNav from '../BottomNav';
import TreatmentHome from './TreatmentHome';
import WasteBreakdown from './WasteBreakdown';
import FacilityCapacity from './FacilityCapacity';
import TreatmentLogs from './TreatmentLogs';

export default function TreatmentDashboard() {
  const navItems = [
    { to: '/treatment/home', icon: LayoutDashboard, label: 'Processing' },
    { to: '/treatment/breakdown', icon: PieChart, label: 'Breakdown' },
    { to: '/treatment/capacity', icon: Gauge, label: 'Capacity' },
    { to: '/treatment/logs', icon: FileText, label: 'Logs' }
  ];

  return (
    <div className="size-full flex flex-col">
      <div className="flex-1 overflow-auto pb-20">
        <Routes>
          <Route index element={<Navigate to="/treatment/home" replace />} />
          <Route path="home" element={<TreatmentHome />} />
          <Route path="breakdown" element={<WasteBreakdown />} />
          <Route path="capacity" element={<FacilityCapacity />} />
          <Route path="logs" element={<TreatmentLogs />} />
        </Routes>
      </div>
      <BottomNav items={navItems} />
    </div>
  );
}
