import { motion } from 'motion/react';
import { Truck, Clock, CheckCircle2, MapPin, Phone } from 'lucide-react';
import GlassCard from '../GlassCard';

export default function PickupStatus() {
  const activePickup = {
    id: 'PKP-5847',
    driver: 'Michael Chen',
    phone: '+1 (555) 123-4567',
    vehicle: 'BT-103',
    eta: '12 mins',
    status: 'in_transit'
  };

  const timeline = [
    { status: 'Requested', time: '09:15 AM', completed: true },
    { status: 'Confirmed', time: '09:18 AM', completed: true },
    { status: 'Driver Assigned', time: '09:25 AM', completed: true },
    { status: 'In Transit', time: '10:42 AM', completed: false },
    { status: 'Arrived', time: 'Pending', completed: false },
    { status: 'Completed', time: 'Pending', completed: false }
  ];

  const upcomingPickups = [
    { id: 'PKP-5848', date: 'May 11, 2026', time: '09:00 AM', type: 'Scheduled' },
    { id: 'PKP-5849', date: 'May 13, 2026', time: '14:30 PM', type: 'Scheduled' }
  ];

  return (
    <div className="min-h-full bg-gradient-to-br from-[#0a0d14] via-[#1a1d29] to-[#0f1219] px-6 py-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-[#e4e7ec] mb-1" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
          Pickup Status
        </h1>
        <p className="text-[#9ca3af]" style={{ fontSize: '0.875rem' }}>
          Track your waste collection
        </p>
      </motion.div>

      <GlassCard delay={0.1} className="p-5 mb-6 border-2 border-[rgba(0,255,136,0.3)]">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-[#00ff88] mb-1" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
              {activePickup.id}
            </h2>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
              <span className="text-[#9ca3af]" style={{ fontSize: '0.75rem' }}>
                Active Pickup
              </span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[#e4e7ec] mb-1" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
              {activePickup.eta}
            </div>
            <div className="text-[#9ca3af]" style={{ fontSize: '0.75rem' }}>
              ETA
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 rounded-xl bg-[rgba(20,23,35,0.6)] mb-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00ff88] to-[#00d4ff] flex items-center justify-center flex-shrink-0">
            <Truck className="w-6 h-6 text-[#0a0d14]" />
          </div>
          <div className="flex-1">
            <div className="text-[#e4e7ec] mb-0.5" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
              {activePickup.driver}
            </div>
            <div className="text-[#9ca3af]" style={{ fontSize: '0.75rem' }}>
              Vehicle: {activePickup.vehicle}
            </div>
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 rounded-xl bg-[rgba(0,255,136,0.2)] flex items-center justify-center"
          >
            <Phone className="w-5 h-5 text-[#00ff88]" />
          </motion.button>
        </div>

        <div className="h-32 rounded-xl bg-[rgba(20,23,35,0.6)] flex items-center justify-center overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-[#00ff88] to-[#00d4ff] opacity-10" />
          <MapPin className="w-12 h-12 text-[#00ff88] opacity-50" />
          <div className="absolute bottom-3 left-3 text-[#9ca3af]" style={{ fontSize: '0.75rem' }}>
            Live tracking map
          </div>
        </div>
      </GlassCard>

      <GlassCard delay={0.2} className="p-5 mb-6">
        <h2 className="text-[#e4e7ec] mb-4" style={{ fontSize: '1.125rem', fontWeight: 600 }}>
          Pickup Timeline
        </h2>

        <div className="space-y-4">
          {timeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              className="flex items-start gap-3"
            >
              <div className="relative flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
                    item.completed
                      ? 'bg-[#00ff88] shadow-[0_0_15px_rgba(0,255,136,0.5)]'
                      : 'bg-[rgba(30,34,48,0.8)] border-2 border-[rgba(0,255,136,0.3)]'
                  }`}
                >
                  {item.completed ? (
                    <CheckCircle2 className="w-4 h-4 text-[#0a0d14]" />
                  ) : (
                    <Clock className="w-4 h-4 text-[#9ca3af]" />
                  )}
                </div>
                {index < timeline.length - 1 && (
                  <div
                    className={`w-0.5 h-12 ${
                      item.completed ? 'bg-[#00ff88]' : 'bg-[rgba(0,255,136,0.15)]'
                    }`}
                  />
                )}
              </div>
              <div className="flex-1 pt-1">
                <div className={`mb-0.5 ${item.completed ? 'text-[#e4e7ec]' : 'text-[#9ca3af]'}`} style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                  {item.status}
                </div>
                <div className="text-[#6b7280]" style={{ fontSize: '0.75rem' }}>
                  {item.time}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>

      <GlassCard delay={0.3} className="p-5">
        <h2 className="text-[#e4e7ec] mb-4" style={{ fontSize: '1.125rem', fontWeight: 600 }}>
          Upcoming Pickups
        </h2>

        <div className="space-y-3">
          {upcomingPickups.map((pickup, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="flex items-center justify-between p-3 rounded-xl bg-[rgba(20,23,35,0.4)] border border-[rgba(0,255,136,0.08)]"
            >
              <div>
                <div className="text-[#e4e7ec] mb-1" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                  {pickup.id}
                </div>
                <div className="flex items-center gap-2 text-[#9ca3af]" style={{ fontSize: '0.75rem' }}>
                  <Clock className="w-3.5 h-3.5" />
                  <span>{pickup.date} at {pickup.time}</span>
                </div>
              </div>
              <span
                className="px-3 py-1 rounded-full"
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  backgroundColor: 'rgba(0,212,255,0.2)',
                  color: '#00d4ff'
                }}
              >
                {pickup.type}
              </span>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
