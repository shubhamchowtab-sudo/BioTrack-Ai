import { motion } from 'motion/react';
import { Package, Truck, MapPin, CheckCircle2, Clock, AlertCircle, Users } from 'lucide-react';
import StatCard from '../StatCard';
import GlassCard from '../GlassCard';

export default function CollectionHome() {
  const stats = [
    { icon: Package, label: 'Active Pickups', value: '12', color: '#00ff88' },
    { icon: Truck, label: 'Drivers On Duty', value: '8', color: '#00d4ff' },
    { icon: CheckCircle2, label: 'Completed Today', value: '34', color: '#ffaa00' },
    { icon: MapPin, label: 'Total Routes', value: '6', color: '#ff00ff' }
  ];

  const activePickups = [
    {
      id: 'PKP-5847',
      facility: 'St. Mary\'s Medical',
      driver: 'Michael Chen',
      vehicle: 'BT-103',
      status: 'in_transit',
      progress: 65,
      eta: '12 mins'
    },
    {
      id: 'PKP-5846',
      facility: 'City General Hospital',
      driver: 'Sarah Williams',
      vehicle: 'BT-102',
      status: 'loading',
      progress: 30,
      eta: '25 mins'
    },
    {
      id: 'PKP-5845',
      facility: 'Riverside Clinic',
      driver: 'David Park',
      vehicle: 'BT-105',
      status: 'pending',
      progress: 10,
      eta: '45 mins'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in_transit': return '#00ff88';
      case 'loading': return '#ffaa00';
      case 'pending': return '#00d4ff';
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
          Operations
        </h1>
        <p className="text-[#9ca3af]" style={{ fontSize: '0.875rem' }}>
          Central Collection Hub
        </p>
      </motion.div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        {stats.map((stat, index) => (
          <StatCard
            key={index}
            icon={stat.icon}
            label={stat.label}
            value={stat.value}
            color={stat.color}
            delay={0.1 + index * 0.05}
          />
        ))}
      </div>

      <GlassCard delay={0.3} className="p-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[#e4e7ec]" style={{ fontSize: '1.125rem', fontWeight: 600 }}>
            Live Pickups
          </h2>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
            <span className="text-[#00ff88]" style={{ fontSize: '0.75rem', fontWeight: 600 }}>
              {activePickups.length} Active
            </span>
          </div>
        </div>

        <div className="space-y-3">
          {activePickups.map((pickup, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="p-4 rounded-2xl bg-[rgba(20,23,35,0.6)] border border-[rgba(0,255,136,0.1)]"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="text-[#e4e7ec] mb-1" style={{ fontSize: '0.9375rem', fontWeight: 600 }}>
                    {pickup.facility}
                  </div>
                  <div className="text-[#9ca3af]" style={{ fontSize: '0.75rem' }}>
                    {pickup.id}
                  </div>
                </div>
                <span
                  className="px-3 py-1 rounded-full capitalize"
                  style={{
                    fontSize: '0.6875rem',
                    fontWeight: 600,
                    backgroundColor: `${getStatusColor(pickup.status)}20`,
                    color: getStatusColor(pickup.status)
                  }}
                >
                  {pickup.status.replace('_', ' ')}
                </span>
              </div>

              <div className="flex items-center gap-3 mb-3">
                <div className="flex items-center gap-2 flex-1">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00ff88] to-[#00d4ff] flex items-center justify-center">
                    <span className="text-[#0a0d14]" style={{ fontSize: '0.6875rem', fontWeight: 700 }}>
                      {pickup.driver.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="text-[#e4e7ec]" style={{ fontSize: '0.8125rem', fontWeight: 500 }}>
                      {pickup.driver}
                    </div>
                    <div className="text-[#9ca3af]" style={{ fontSize: '0.6875rem' }}>
                      {pickup.vehicle}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-[#00ff88]">
                    <Clock className="w-3.5 h-3.5" />
                    <span style={{ fontSize: '0.8125rem', fontWeight: 600 }}>
                      {pickup.eta}
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative h-2 rounded-full bg-[rgba(30,34,48,0.8)] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pickup.progress}%` }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                  className="h-full rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${getStatusColor(pickup.status)}, ${getStatusColor(pickup.status)}dd)`
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>

      <GlassCard delay={0.5} className="p-5">
        <h2 className="text-[#e4e7ec] mb-4" style={{ fontSize: '1.125rem', fontWeight: 600 }}>
          Quick Actions
        </h2>

        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Assign Driver', icon: Users, color: '#00ff88' },
            { label: 'Add Route', icon: MapPin, color: '#00d4ff' },
            { label: 'Fleet Status', icon: Truck, color: '#ffaa00' },
            { label: 'View Alerts', icon: AlertCircle, color: '#ff4444' }
          ].map((action, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + index * 0.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-4 rounded-2xl bg-[rgba(30,34,48,0.4)] border border-[rgba(0,255,136,0.15)] hover:border-[rgba(0,255,136,0.3)] transition-all"
            >
              <action.icon
                className="w-6 h-6 mx-auto mb-2"
                style={{ color: action.color }}
              />
              <div className="text-[#e4e7ec]" style={{ fontSize: '0.75rem', fontWeight: 600 }}>
                {action.label}
              </div>
            </motion.button>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
