import { motion } from 'motion/react';
import { Truck, Gauge, Droplet, AlertTriangle, CheckCircle2, Wrench } from 'lucide-react';
import GlassCard from '../GlassCard';

export default function VehicleMonitoring() {
  const vehicles = [
    {
      id: 'BT-103',
      status: 'active',
      driver: 'Michael Chen',
      fuel: 78,
      mileage: '145 km',
      lastService: '2 days ago',
      health: 95,
      alerts: []
    },
    {
      id: 'BT-102',
      status: 'active',
      driver: 'Sarah Williams',
      fuel: 62,
      mileage: '89 km',
      lastService: '5 days ago',
      health: 92,
      alerts: []
    },
    {
      id: 'BT-105',
      status: 'active',
      driver: 'David Park',
      fuel: 45,
      mileage: '112 km',
      lastService: '1 week ago',
      health: 88,
      alerts: ['Low fuel']
    },
    {
      id: 'BT-101',
      status: 'maintenance',
      driver: null,
      fuel: 0,
      mileage: '0 km',
      lastService: 'In progress',
      health: 70,
      alerts: ['Scheduled maintenance']
    },
    {
      id: 'BT-104',
      status: 'idle',
      driver: null,
      fuel: 95,
      mileage: '0 km',
      lastService: '1 day ago',
      health: 98,
      alerts: []
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '#00ff88';
      case 'idle': return '#00d4ff';
      case 'maintenance': return '#ffaa00';
      default: return '#9ca3af';
    }
  };

  const getHealthColor = (health: number) => {
    if (health >= 90) return '#00ff88';
    if (health >= 75) return '#ffaa00';
    return '#ff4444';
  };

  const getFuelColor = (fuel: number) => {
    if (fuel >= 60) return '#00ff88';
    if (fuel >= 30) return '#ffaa00';
    return '#ff4444';
  };

  return (
    <div className="min-h-full bg-gradient-to-br from-[#0a0d14] via-[#1a1d29] to-[#0f1219] px-6 py-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-[#e4e7ec] mb-1" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
          Fleet
        </h1>
        <p className="text-[#9ca3af]" style={{ fontSize: '0.875rem' }}>
          Vehicle monitoring & status
        </p>
      </motion.div>

      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: 'Active', count: '3', icon: CheckCircle2, color: '#00ff88' },
          { label: 'Idle', count: '1', icon: Truck, color: '#00d4ff' },
          { label: 'Maintenance', count: '1', icon: Wrench, color: '#ffaa00' }
        ].map((stat, index) => (
          <GlassCard key={index} delay={0.1 + index * 0.05} className="p-3">
            <stat.icon
              className="w-5 h-5 mx-auto mb-2"
              style={{ color: stat.color }}
            />
            <div className="text-center">
              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: stat.color }}>
                {stat.count}
              </div>
              <div className="text-[#9ca3af]" style={{ fontSize: '0.6875rem' }}>
                {stat.label}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      <div className="space-y-4">
        {vehicles.map((vehicle, index) => (
          <GlassCard key={index} delay={0.2 + index * 0.05} className="p-4">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${getStatusColor(vehicle.status)}30, ${getStatusColor(vehicle.status)}15)`,
                    boxShadow: `0 0 20px ${getStatusColor(vehicle.status)}20`
                  }}
                >
                  <Truck className="w-6 h-6" style={{ color: getStatusColor(vehicle.status) }} />
                </div>
                <div>
                  <h3 className="text-[#e4e7ec] mb-0.5" style={{ fontSize: '1.125rem', fontWeight: 600 }}>
                    {vehicle.id}
                  </h3>
                  <div className="text-[#9ca3af]" style={{ fontSize: '0.8125rem' }}>
                    {vehicle.driver || 'Not assigned'}
                  </div>
                </div>
              </div>
              <span
                className="px-3 py-1 rounded-full capitalize"
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  backgroundColor: `${getStatusColor(vehicle.status)}20`,
                  color: getStatusColor(vehicle.status)
                }}
              >
                {vehicle.status}
              </span>
            </div>

            {vehicle.alerts.length > 0 && (
              <div className="mb-4 p-2.5 rounded-lg bg-[rgba(255,170,0,0.1)] border border-[rgba(255,170,0,0.3)] flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[#ffaa00] flex-shrink-0" />
                <span className="text-[#ffaa00]" style={{ fontSize: '0.8125rem', fontWeight: 600 }}>
                  {vehicle.alerts.join(', ')}
                </span>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5 text-[#9ca3af]">
                    <Droplet className="w-4 h-4" />
                    <span style={{ fontSize: '0.75rem' }}>Fuel</span>
                  </div>
                  <span
                    style={{
                      fontSize: '0.8125rem',
                      fontWeight: 600,
                      color: getFuelColor(vehicle.fuel)
                    }}
                  >
                    {vehicle.fuel}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[rgba(30,34,48,0.8)] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${vehicle.fuel}%` }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.8 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: getFuelColor(vehicle.fuel) }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5 text-[#9ca3af]">
                    <Gauge className="w-4 h-4" />
                    <span style={{ fontSize: '0.75rem' }}>Health</span>
                  </div>
                  <span
                    style={{
                      fontSize: '0.8125rem',
                      fontWeight: 600,
                      color: getHealthColor(vehicle.health)
                    }}
                  >
                    {vehicle.health}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[rgba(30,34,48,0.8)] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${vehicle.health}%` }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.8 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: getHealthColor(vehicle.health) }}
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[#9ca3af]" style={{ fontSize: '0.8125rem' }}>
              <div className="flex items-center gap-1">
                <span>Today:</span>
                <span className="text-[#e4e7ec] font-semibold">{vehicle.mileage}</span>
              </div>
              <div className="flex items-center gap-1">
                <Wrench className="w-3.5 h-3.5" />
                <span>{vehicle.lastService}</span>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
