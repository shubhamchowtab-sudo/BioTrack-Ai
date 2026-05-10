import { motion } from 'motion/react';
import { User, Phone, MapPin, Package, Star, Navigation } from 'lucide-react';
import GlassCard from '../GlassCard';

export default function DriverTracking() {
  const drivers = [
    {
      name: 'Michael Chen',
      id: 'DRV-001',
      vehicle: 'BT-103',
      status: 'active',
      pickups: 5,
      rating: 4.9,
      location: 'Downtown District',
      phone: '+1 (555) 123-4567'
    },
    {
      name: 'Sarah Williams',
      id: 'DRV-002',
      vehicle: 'BT-102',
      status: 'active',
      pickups: 4,
      rating: 4.8,
      location: 'Medical Center Area',
      phone: '+1 (555) 234-5678'
    },
    {
      name: 'David Park',
      id: 'DRV-003',
      vehicle: 'BT-105',
      status: 'active',
      pickups: 3,
      rating: 5.0,
      location: 'West Side',
      phone: '+1 (555) 345-6789'
    },
    {
      name: 'Emily Rodriguez',
      id: 'DRV-004',
      vehicle: 'BT-101',
      status: 'break',
      pickups: 6,
      rating: 4.7,
      location: 'North Station',
      phone: '+1 (555) 456-7890'
    },
    {
      name: 'James Kim',
      id: 'DRV-005',
      vehicle: 'BT-104',
      status: 'offline',
      pickups: 0,
      rating: 4.9,
      location: 'Hub',
      phone: '+1 (555) 567-8901'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '#00ff88';
      case 'break': return '#ffaa00';
      case 'offline': return '#6b7280';
      default: return '#9ca3af';
    }
  };

  return (
    <div className="min-h-full bg-gradient-to-br from-[#0a0d14] via-[#1a1d29] to-[#0f1219] px-6 py-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-[#e4e7ec] mb-1" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
          Driver Tracking
        </h1>
        <p className="text-[#9ca3af]" style={{ fontSize: '0.875rem' }}>
          Monitor active drivers
        </p>
      </motion.div>

      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: 'Active', count: '3', color: '#00ff88' },
          { label: 'On Break', count: '1', color: '#ffaa00' },
          { label: 'Offline', count: '1', color: '#6b7280' }
        ].map((stat, index) => (
          <GlassCard key={index} delay={0.1 + index * 0.05} className="p-3 text-center">
            <div className="text-[#9ca3af] mb-1" style={{ fontSize: '0.75rem' }}>
              {stat.label}
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: stat.color }}>
              {stat.count}
            </div>
          </GlassCard>
        ))}
      </div>

      <div className="space-y-4">
        {drivers.map((driver, index) => (
          <GlassCard key={index} delay={0.2 + index * 0.05} className="p-4">
            <div className="flex items-start gap-4">
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00ff88] to-[#00d4ff] flex items-center justify-center flex-shrink-0">
                  <User className="w-7 h-7 text-[#0a0d14]" />
                </div>
                <div
                  className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-[#1a1d29]"
                  style={{ backgroundColor: getStatusColor(driver.status) }}
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-[#e4e7ec] mb-0.5" style={{ fontSize: '1rem', fontWeight: 600 }}>
                      {driver.name}
                    </h3>
                    <div className="flex items-center gap-2 text-[#9ca3af]" style={{ fontSize: '0.75rem' }}>
                      <span>{driver.id}</span>
                      <span>•</span>
                      <span>{driver.vehicle}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-[#ffaa00] text-[#ffaa00]" />
                    <span className="text-[#e4e7ec]" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                      {driver.rating}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-3">
                  <div className="flex items-center gap-1.5 text-[#9ca3af]">
                    <MapPin className="w-4 h-4" />
                    <span style={{ fontSize: '0.8125rem' }}>{driver.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#9ca3af]">
                    <Package className="w-4 h-4" />
                    <span style={{ fontSize: '0.8125rem' }}>{driver.pickups} pickups</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 h-9 rounded-xl bg-gradient-to-r from-[#00ff88] to-[#00d4ff] text-[#0a0d14] flex items-center justify-center gap-2"
                    style={{ fontWeight: 600, fontSize: '0.8125rem' }}
                  >
                    <Navigation className="w-4 h-4" />
                    Track
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    className="w-9 h-9 rounded-xl bg-[rgba(0,255,136,0.2)] text-[#00ff88] flex items-center justify-center"
                  >
                    <Phone className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
