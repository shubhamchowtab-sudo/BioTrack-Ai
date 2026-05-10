import { motion } from 'motion/react';
import { Trash2, Syringe, Droplet, Beaker, AlertCircle, TrendingUp, Plus, Package } from 'lucide-react';
import StatCard from '../StatCard';
import GlassCard from '../GlassCard';

export default function ClinicHome() {
  const wasteCategories = [
    { name: 'Infectious', amount: '42.5 kg', icon: Droplet, color: '#ff4444', percentage: 78 },
    { name: 'Sharps', amount: '18.3 kg', icon: Syringe, color: '#ffaa00', percentage: 45 },
    { name: 'Plastic', amount: '35.7 kg', icon: Trash2, color: '#00d4ff', percentage: 92 },
    { name: 'Chemical', amount: '12.1 kg', icon: Beaker, color: '#ff00ff', percentage: 28 }
  ];

  const bins = [
    { id: 'BIN-001', location: 'ICU Ward', status: 'full', fill: 95, color: '#ff4444' },
    { id: 'BIN-002', location: 'Surgery', status: 'half', fill: 58, color: '#ffaa00' },
    { id: 'BIN-003', location: 'ER', status: 'half', fill: 45, color: '#ffaa00' },
    { id: 'BIN-004', location: 'Lab', status: 'empty', fill: 12, color: '#00ff88' }
  ];

  return (
    <div className="min-h-full bg-gradient-to-br from-[#0a0d14] via-[#1a1d29] to-[#0f1219] px-6 py-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-[#e4e7ec] mb-1" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
          Dashboard
        </h1>
        <p className="text-[#9ca3af]" style={{ fontSize: '0.875rem' }}>
          St. Mary's Medical Center
        </p>
      </motion.div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <StatCard
          icon={Trash2}
          label="Today's Waste"
          value="108.6 kg"
          change="+12.3%"
          trend="up"
          color="#00ff88"
          delay={0.1}
        />
        <StatCard
          icon={TrendingUp}
          label="This Month"
          value="2.4 tons"
          change="+8.5%"
          trend="up"
          color="#00d4ff"
          delay={0.15}
        />
      </div>

      <GlassCard delay={0.2} className="p-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[#e4e7ec]" style={{ fontSize: '1.125rem', fontWeight: 600 }}>
            Waste by Category
          </h2>
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00ff88] to-[#00d4ff] flex items-center justify-center"
          >
            <Plus className="w-5 h-5 text-[#0a0d14]" />
          </motion.button>
        </div>

        <div className="space-y-3">
          {wasteCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="flex items-center gap-3"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: `linear-gradient(135deg, ${category.color}25, ${category.color}15)`,
                  boxShadow: `0 0 15px ${category.color}20`
                }}
              >
                <category.icon className="w-5 h-5" style={{ color: category.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[#e4e7ec]" style={{ fontSize: '0.875rem', fontWeight: 500 }}>
                    {category.name}
                  </span>
                  <span className="text-[#9ca3af]" style={{ fontSize: '0.8125rem' }}>
                    {category.amount}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[rgba(30,34,48,0.6)] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${category.percentage}%` }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                    className="h-full rounded-full"
                    style={{
                      background: `linear-gradient(90deg, ${category.color}, ${category.color}dd)`
                    }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>

      <GlassCard delay={0.4} className="p-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[#e4e7ec]" style={{ fontSize: '1.125rem', fontWeight: 600 }}>
            Bin Status
          </h2>
          <div className="flex items-center gap-1">
            <AlertCircle className="w-4 h-4 text-[#ff4444]" />
            <span className="text-[#ff4444]" style={{ fontSize: '0.75rem', fontWeight: 600 }}>
              1 Full
            </span>
          </div>
        </div>

        <div className="space-y-3">
          {bins.map((bin, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="flex items-center gap-3 p-3 rounded-xl bg-[rgba(20,23,35,0.4)] border border-[rgba(0,255,136,0.08)]"
            >
              <div className="relative w-12 h-12 flex-shrink-0">
                <svg className="w-12 h-12 -rotate-90">
                  <circle
                    cx="24"
                    cy="24"
                    r="20"
                    fill="none"
                    stroke="rgba(30,34,48,0.8)"
                    strokeWidth="4"
                  />
                  <motion.circle
                    cx="24"
                    cy="24"
                    r="20"
                    fill="none"
                    stroke={bin.color}
                    strokeWidth="4"
                    strokeLinecap="round"
                    initial={{ strokeDasharray: '0 125.6' }}
                    animate={{ strokeDasharray: `${bin.fill * 1.256} 125.6` }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.8 }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-[#e4e7ec]" style={{ fontSize: '0.6875rem', fontWeight: 600 }}>
                    {bin.fill}%
                  </span>
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-[#e4e7ec]" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                    {bin.id}
                  </span>
                  <span
                    className="px-2 py-0.5 rounded-full capitalize"
                    style={{
                      fontSize: '0.625rem',
                      fontWeight: 600,
                      backgroundColor: `${bin.color}20`,
                      color: bin.color
                    }}
                  >
                    {bin.status}
                  </span>
                </div>
                <p className="text-[#9ca3af]" style={{ fontSize: '0.75rem' }}>
                  {bin.location}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>

      <motion.button
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
        whileTap={{ scale: 0.95 }}
        className="w-full h-14 rounded-2xl bg-gradient-to-r from-[#00ff88] to-[#00d4ff] text-[#0a0d14] flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(0,255,136,0.4)]"
        style={{ fontWeight: 600, fontSize: '0.9375rem' }}
      >
        <Package className="w-5 h-5" />
        Schedule Pickup
      </motion.button>
    </div>
  );
}
