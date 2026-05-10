import { motion } from 'motion/react';
import { MapPin, Clock, TrendingUp, CheckCircle2, Navigation } from 'lucide-react';
import GlassCard from '../GlassCard';

export default function RouteManagement() {
  const routes = [
    {
      id: 'Route A',
      stops: 8,
      completed: 6,
      distance: '24.5 km',
      duration: '2h 15m',
      efficiency: 92,
      status: 'active',
      driver: 'Michael Chen'
    },
    {
      id: 'Route B',
      stops: 6,
      completed: 4,
      distance: '18.2 km',
      duration: '1h 45m',
      efficiency: 88,
      status: 'active',
      driver: 'Sarah Williams'
    },
    {
      id: 'Route C',
      stops: 10,
      completed: 3,
      distance: '32.1 km',
      duration: '3h 10m',
      efficiency: 75,
      status: 'active',
      driver: 'David Park'
    },
    {
      id: 'Route D',
      stops: 5,
      completed: 5,
      distance: '15.8 km',
      duration: '1h 30m',
      efficiency: 95,
      status: 'completed',
      driver: 'Emily Rodriguez'
    }
  ];

  const getEfficiencyColor = (efficiency: number) => {
    if (efficiency >= 90) return '#00ff88';
    if (efficiency >= 80) return '#ffaa00';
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
          Routes
        </h1>
        <p className="text-[#9ca3af]" style={{ fontSize: '0.875rem' }}>
          Optimize collection routes
        </p>
      </motion.div>

      <GlassCard delay={0.1} className="p-5 mb-6">
        <h2 className="text-[#e4e7ec] mb-4" style={{ fontSize: '1.125rem', fontWeight: 600 }}>
          AI Route Optimization
        </h2>

        <div className="space-y-3">
          {[
            { metric: 'Total Distance', value: '90.6 km', change: '-8.3%', trend: 'down' },
            { metric: 'Avg Efficiency', value: '87.5%', change: '+5.2%', trend: 'up' },
            { metric: 'Time Saved', value: '45 mins', change: '+12%', trend: 'up' }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.05 }}
              className="flex items-center justify-between p-3 rounded-xl bg-[rgba(20,23,35,0.4)]"
            >
              <span className="text-[#9ca3af]" style={{ fontSize: '0.875rem' }}>
                {item.metric}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[#e4e7ec]" style={{ fontSize: '0.9375rem', fontWeight: 600 }}>
                  {item.value}
                </span>
                <span
                  className={item.trend === 'up' ? 'text-[#00ff88]' : 'text-[#00d4ff]'}
                  style={{ fontSize: '0.75rem', fontWeight: 600 }}
                >
                  {item.change}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>

      <div className="space-y-4">
        {routes.map((route, index) => (
          <GlassCard key={index} delay={0.3 + index * 0.05} className="p-4">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-[#e4e7ec] mb-1" style={{ fontSize: '1.125rem', fontWeight: 600 }}>
                  {route.id}
                </h3>
                <div className="text-[#9ca3af]" style={{ fontSize: '0.8125rem' }}>
                  {route.driver}
                </div>
              </div>
              <div
                className="flex items-center gap-1 px-3 py-1 rounded-full"
                style={{
                  backgroundColor: `${getEfficiencyColor(route.efficiency)}20`,
                  color: getEfficiencyColor(route.efficiency)
                }}
              >
                <TrendingUp className="w-3.5 h-3.5" />
                <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>
                  {route.efficiency}%
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="p-2 rounded-lg bg-[rgba(20,23,35,0.4)] text-center">
                <div className="text-[#9ca3af] mb-1" style={{ fontSize: '0.6875rem' }}>
                  Stops
                </div>
                <div className="text-[#e4e7ec]" style={{ fontSize: '0.9375rem', fontWeight: 600 }}>
                  {route.completed}/{route.stops}
                </div>
              </div>
              <div className="p-2 rounded-lg bg-[rgba(20,23,35,0.4)] text-center">
                <div className="text-[#9ca3af] mb-1" style={{ fontSize: '0.6875rem' }}>
                  Distance
                </div>
                <div className="text-[#e4e7ec]" style={{ fontSize: '0.9375rem', fontWeight: 600 }}>
                  {route.distance}
                </div>
              </div>
              <div className="p-2 rounded-lg bg-[rgba(20,23,35,0.4)] text-center">
                <div className="text-[#9ca3af] mb-1" style={{ fontSize: '0.6875rem' }}>
                  Duration
                </div>
                <div className="text-[#e4e7ec]" style={{ fontSize: '0.9375rem', fontWeight: 600 }}>
                  {route.duration}
                </div>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-2 text-[#9ca3af]" style={{ fontSize: '0.75rem' }}>
                <span>Progress</span>
                <span>{Math.round((route.completed / route.stops) * 100)}%</span>
              </div>
              <div className="h-2 rounded-full bg-[rgba(30,34,48,0.8)] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(route.completed / route.stops) * 100}%` }}
                  transition={{ delay: 0.4 + index * 0.1, duration: 0.8 }}
                  className="h-full rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${getEfficiencyColor(route.efficiency)}, ${getEfficiencyColor(route.efficiency)}dd)`
                  }}
                />
              </div>
            </div>

            <motion.button
              whileTap={{ scale: 0.95 }}
              className="w-full h-10 rounded-xl bg-[rgba(0,255,136,0.15)] text-[#00ff88] flex items-center justify-center gap-2 hover:bg-[rgba(0,255,136,0.2)] transition-all"
              style={{ fontWeight: 600, fontSize: '0.875rem' }}
            >
              <Navigation className="w-4 h-4" />
              View Route Map
            </motion.button>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
