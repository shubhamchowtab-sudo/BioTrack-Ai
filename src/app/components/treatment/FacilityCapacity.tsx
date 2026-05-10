import { motion } from 'motion/react';
import { Gauge, TrendingUp, AlertTriangle, Zap } from 'lucide-react';
import GlassCard from '../GlassCard';

export default function FacilityCapacity() {
  const facilities = [
    {
      name: 'Autoclave Unit A',
      capacity: 85,
      current: 156,
      max: 200,
      unit: 'kg/h',
      status: 'optimal',
      efficiency: 92
    },
    {
      name: 'Autoclave Unit B',
      capacity: 78,
      current: 142,
      max: 200,
      unit: 'kg/h',
      status: 'optimal',
      efficiency: 89
    },
    {
      name: 'Chemical Treatment',
      capacity: 45,
      current: 68,
      max: 150,
      unit: 'kg/h',
      status: 'low',
      efficiency: 76
    },
    {
      name: 'Incinerator',
      capacity: 92,
      current: 184,
      max: 200,
      unit: 'kg/h',
      status: 'high',
      efficiency: 94
    },
    {
      name: 'Storage Area',
      capacity: 68,
      current: 3.4,
      max: 5,
      unit: 'tons',
      status: 'optimal',
      efficiency: 88
    }
  ];

  const getCapacityColor = (capacity: number) => {
    if (capacity < 50) return '#00d4ff';
    if (capacity < 80) return '#00ff88';
    if (capacity < 95) return '#ffaa00';
    return '#ff4444';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'optimal': return '#00ff88';
      case 'low': return '#00d4ff';
      case 'high': return '#ffaa00';
      case 'critical': return '#ff4444';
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
          Capacity
        </h1>
        <p className="text-[#9ca3af]" style={{ fontSize: '0.875rem' }}>
          Facility utilization monitoring
        </p>
      </motion.div>

      <GlassCard delay={0.1} className="p-5 mb-6">
        <h2 className="text-[#e4e7ec] mb-4" style={{ fontSize: '1.125rem', fontWeight: 600 }}>
          Overall Facility Status
        </h2>

        <div className="flex items-center justify-center mb-6">
          <div className="relative w-40 h-40">
            <svg className="w-40 h-40 -rotate-90">
              <circle
                cx="80"
                cy="80"
                r="65"
                fill="none"
                stroke="rgba(30,34,48,0.8)"
                strokeWidth="12"
              />
              <motion.circle
                cx="80"
                cy="80"
                r="65"
                fill="none"
                stroke="#00ff88"
                strokeWidth="12"
                strokeLinecap="round"
                initial={{ strokeDasharray: '0 408' }}
                animate={{ strokeDasharray: '292 408' }}
                transition={{ delay: 0.2, duration: 1 }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-[#00ff88]" style={{ fontSize: '2.25rem', fontWeight: 700 }}>
                72%
              </div>
              <div className="text-[#9ca3af]" style={{ fontSize: '0.75rem' }}>
                Total Capacity
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Active Units', value: '5', color: '#00ff88' },
            { label: 'Avg Load', value: '73%', color: '#ffaa00' },
            { label: 'Efficiency', value: '88%', color: '#00d4ff' }
          ].map((stat, index) => (
            <div key={index} className="text-center p-3 rounded-xl bg-[rgba(20,23,35,0.4)]">
              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: stat.color }}>
                {stat.value}
              </div>
              <div className="text-[#9ca3af]" style={{ fontSize: '0.6875rem' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      <div className="space-y-4">
        {facilities.map((facility, index) => (
          <GlassCard key={index} delay={0.2 + index * 0.05} className="p-4">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${getCapacityColor(facility.capacity)}30, ${getCapacityColor(facility.capacity)}15)`,
                    boxShadow: `0 0 20px ${getCapacityColor(facility.capacity)}20`
                  }}
                >
                  <Gauge className="w-6 h-6" style={{ color: getCapacityColor(facility.capacity) }} />
                </div>
                <div>
                  <h3 className="text-[#e4e7ec] mb-0.5" style={{ fontSize: '1rem', fontWeight: 600 }}>
                    {facility.name}
                  </h3>
                  <div className="text-[#9ca3af]" style={{ fontSize: '0.75rem' }}>
                    {facility.current} / {facility.max} {facility.unit}
                  </div>
                </div>
              </div>
              <span
                className="px-3 py-1 rounded-full capitalize"
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  backgroundColor: `${getStatusColor(facility.status)}20`,
                  color: getStatusColor(facility.status)
                }}
              >
                {facility.status}
              </span>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[#9ca3af]" style={{ fontSize: '0.75rem' }}>
                  Capacity Usage
                </span>
                <span
                  style={{
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    color: getCapacityColor(facility.capacity)
                  }}
                >
                  {facility.capacity}%
                </span>
              </div>
              <div className="h-3 rounded-full bg-[rgba(30,34,48,0.8)] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${facility.capacity}%` }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.8 }}
                  className="h-full rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${getCapacityColor(facility.capacity)}, ${getCapacityColor(facility.capacity)}dd)`
                  }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#ffaa00]" />
                <span className="text-[#9ca3af]" style={{ fontSize: '0.8125rem' }}>
                  Efficiency
                </span>
              </div>
              <span className="text-[#e4e7ec]" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                {facility.efficiency}%
              </span>
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassCard delay={0.5} className="p-4 mt-6 border-2 border-[rgba(255,170,0,0.3)]">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-[#ffaa00] flex-shrink-0 mt-0.5" />
          <div>
            <div className="text-[#ffaa00] mb-1" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
              Capacity Alert
            </div>
            <div className="text-[#9ca3af]" style={{ fontSize: '0.8125rem' }}>
              Incinerator approaching maximum capacity. Consider scheduling maintenance or reducing intake.
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
