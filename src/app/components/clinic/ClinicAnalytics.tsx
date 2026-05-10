import { motion } from 'motion/react';
import { BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { TrendingUp, TrendingDown, Calendar } from 'lucide-react';
import GlassCard from '../GlassCard';
import StatCard from '../StatCard';

export default function ClinicAnalytics() {
  const weeklyData = [
    { day: 'Mon', weight: 95 },
    { day: 'Tue', weight: 112 },
    { day: 'Wed', weight: 88 },
    { day: 'Thu', weight: 125 },
    { day: 'Fri', weight: 108 },
    { day: 'Sat', weight: 72 },
    { day: 'Sun', weight: 65 }
  ];

  const categoryData = [
    { name: 'Infectious', value: 42.5, color: '#ff4444' },
    { name: 'Plastic', value: 35.7, color: '#00d4ff' },
    { name: 'Sharps', value: 18.3, color: '#ffaa00' },
    { name: 'Chemical', value: 12.1, color: '#ff00ff' }
  ];

  const metrics = [
    { label: 'Avg Daily', value: '94.8 kg', change: '+5.2%', trend: 'up' as const },
    { label: 'Compliance', value: '98.5%', change: '+2.1%', trend: 'up' as const },
    { label: 'Pickups', value: '47', change: '-3.4%', trend: 'down' as const }
  ];

  return (
    <div className="min-h-full bg-gradient-to-br from-[#0a0d14] via-[#1a1d29] to-[#0f1219] px-6 py-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-[#e4e7ec] mb-1" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
          Analytics
        </h1>
        <p className="text-[#9ca3af]" style={{ fontSize: '0.875rem' }}>
          Waste management insights
        </p>
      </motion.div>

      <GlassCard delay={0.1} className="p-4 mb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#00ff88]" />
            <span className="text-[#e4e7ec]" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
              Last 7 Days
            </span>
          </div>
          <button className="text-[#00ff88]" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
            Change
          </button>
        </div>
      </GlassCard>

      <div className="grid grid-cols-3 gap-3 mb-6">
        {metrics.map((metric, index) => (
          <GlassCard key={index} delay={0.15 + index * 0.05} className="p-3">
            <div className="text-[#9ca3af] mb-1" style={{ fontSize: '0.6875rem' }}>
              {metric.label}
            </div>
            <div className="text-[#e4e7ec] mb-1" style={{ fontSize: '1.125rem', fontWeight: 700 }}>
              {metric.value}
            </div>
            <div className="flex items-center gap-1">
              {metric.trend === 'up' ? (
                <TrendingUp className="w-3 h-3 text-[#00ff88]" />
              ) : (
                <TrendingDown className="w-3 h-3 text-[#ff4444]" />
              )}
              <span
                className={metric.trend === 'up' ? 'text-[#00ff88]' : 'text-[#ff4444]'}
                style={{ fontSize: '0.6875rem', fontWeight: 600 }}
              >
                {metric.change}
              </span>
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassCard delay={0.2} className="p-5 mb-6">
        <h2 className="text-[#e4e7ec] mb-4" style={{ fontSize: '1.125rem', fontWeight: 600 }}>
          Weekly Waste Volume
        </h2>

        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData}>
              <XAxis
                dataKey="day"
                stroke="#9ca3af"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#9ca3af"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}kg`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(30, 34, 48, 0.95)',
                  border: '1px solid rgba(0, 255, 136, 0.3)',
                  borderRadius: '12px',
                  color: '#e4e7ec'
                }}
              />
              <Bar
                dataKey="weight"
                fill="url(#colorGradient)"
                radius={[8, 8, 0, 0]}
              />
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00ff88" />
                  <stop offset="100%" stopColor="#00d4ff" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      <GlassCard delay={0.3} className="p-5 mb-6">
        <h2 className="text-[#e4e7ec] mb-4" style={{ fontSize: '1.125rem', fontWeight: 600 }}>
          Waste Distribution
        </h2>

        <div className="flex items-center justify-between">
          <div className="h-48 w-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="flex-1 space-y-2">
            {categoryData.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.05 }}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                  <span className="text-[#e4e7ec]" style={{ fontSize: '0.875rem' }}>
                    {category.name}
                  </span>
                </div>
                <span className="text-[#9ca3af]" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                  {category.value} kg
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </GlassCard>

      <GlassCard delay={0.4} className="p-5">
        <h2 className="text-[#e4e7ec] mb-4" style={{ fontSize: '1.125rem', fontWeight: 600 }}>
          AI Insights
        </h2>

        <div className="space-y-3">
          {[
            {
              title: 'Peak Generation Time',
              description: 'Waste generation peaks between 10 AM - 2 PM',
              color: '#00ff88'
            },
            {
              title: 'Optimization Opportunity',
              description: 'Consider scheduling pickups for Monday mornings',
              color: '#00d4ff'
            },
            {
              title: 'Compliance Alert',
              description: 'All waste categories properly segregated this week',
              color: '#ffaa00'
            }
          ].map((insight, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="p-3 rounded-xl bg-[rgba(20,23,35,0.4)] border border-[rgba(0,255,136,0.08)]"
            >
              <div className="flex items-start gap-3">
                <div
                  className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                  style={{ backgroundColor: insight.color }}
                />
                <div className="flex-1">
                  <div className="text-[#e4e7ec] mb-1" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                    {insight.title}
                  </div>
                  <div className="text-[#9ca3af]" style={{ fontSize: '0.8125rem' }}>
                    {insight.description}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
