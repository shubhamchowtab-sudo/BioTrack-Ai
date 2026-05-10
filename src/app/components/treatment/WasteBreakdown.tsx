import { motion } from 'motion/react';
import { PieChart, Pie, Cell, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { Droplet, Syringe, Recycle, Beaker } from 'lucide-react';
import GlassCard from '../GlassCard';

export default function WasteBreakdown() {
  const categoryData = [
    { name: 'Infectious', value: 850, color: '#ff4444', icon: Droplet },
    { name: 'Sharps', value: 420, color: '#ffaa00', icon: Syringe },
    { name: 'Plastic', value: 680, color: '#00d4ff', icon: Recycle },
    { name: 'Chemical', value: 290, color: '#ff00ff', icon: Beaker }
  ];

  const dailyData = [
    { day: 'Mon', infectious: 145, sharps: 68, plastic: 112, chemical: 45 },
    { day: 'Tue', infectious: 158, sharps: 72, plastic: 125, chemical: 52 },
    { day: 'Wed', infectious: 142, sharps: 65, plastic: 108, chemical: 48 },
    { day: 'Thu', infectious: 165, sharps: 78, plastic: 135, chemical: 58 },
    { day: 'Fri', infectious: 152, sharps: 70, plastic: 118, chemical: 50 },
    { day: 'Sat', infectious: 88, sharps: 35, plastic: 82, chemical: 37 },
    { day: 'Sun', infectious: 0, sharps: 32, plastic: 0, chemical: 0 }
  ];

  const totalWeight = categoryData.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="min-h-full bg-gradient-to-br from-[#0a0d14] via-[#1a1d29] to-[#0f1219] px-6 py-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-[#e4e7ec] mb-1" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
          Waste Breakdown
        </h1>
        <p className="text-[#9ca3af]" style={{ fontSize: '0.875rem' }}>
          Category distribution analytics
        </p>
      </motion.div>

      <GlassCard delay={0.1} className="p-5 mb-6">
        <h2 className="text-[#e4e7ec] mb-4" style={{ fontSize: '1.125rem', fontWeight: 600 }}>
          Total Processed This Week
        </h2>

        <div className="flex items-center justify-center mb-6">
          <div className="relative">
            <div className="h-48 w-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={6}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-[#00ff88]" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
                {(totalWeight / 1000).toFixed(1)}
              </div>
              <div className="text-[#9ca3af]" style={{ fontSize: '0.75rem' }}>
                tons
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {categoryData.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + index * 0.05 }}
              className="p-3 rounded-xl bg-[rgba(20,23,35,0.4)] border border-[rgba(0,255,136,0.08)]"
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${category.color}30, ${category.color}15)`
                  }}
                >
                  <category.icon className="w-4 h-4" style={{ color: category.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[#e4e7ec]" style={{ fontSize: '0.8125rem', fontWeight: 600 }}>
                    {category.name}
                  </div>
                </div>
              </div>
              <div className="flex items-baseline gap-1">
                <span style={{ fontSize: '1.25rem', fontWeight: 700, color: category.color }}>
                  {category.value}
                </span>
                <span className="text-[#9ca3af]" style={{ fontSize: '0.75rem' }}>
                  kg
                </span>
              </div>
              <div className="mt-1 text-[#9ca3af]" style={{ fontSize: '0.6875rem' }}>
                {((category.value / totalWeight) * 100).toFixed(1)}% of total
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>

      <GlassCard delay={0.3} className="p-5 mb-6">
        <h2 className="text-[#e4e7ec] mb-4" style={{ fontSize: '1.125rem', fontWeight: 600 }}>
          Daily Volume Trends
        </h2>

        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dailyData}>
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
              <Bar dataKey="infectious" stackId="a" fill="#ff4444" radius={[0, 0, 0, 0]} />
              <Bar dataKey="sharps" stackId="a" fill="#ffaa00" radius={[0, 0, 0, 0]} />
              <Bar dataKey="plastic" stackId="a" fill="#00d4ff" radius={[0, 0, 0, 0]} />
              <Bar dataKey="chemical" stackId="a" fill="#ff00ff" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      <GlassCard delay={0.4} className="p-5">
        <h2 className="text-[#e4e7ec] mb-4" style={{ fontSize: '1.125rem', fontWeight: 600 }}>
          Treatment Methods
        </h2>

        <div className="space-y-3">
          {[
            { method: 'Autoclave Sterilization', percentage: 68, color: '#00ff88' },
            { method: 'Chemical Treatment', percentage: 15, color: '#ff00ff' },
            { method: 'Incineration', percentage: 10, color: '#ff4444' },
            { method: 'Encapsulation', percentage: 7, color: '#ffaa00' }
          ].map((method, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.05 }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[#e4e7ec]" style={{ fontSize: '0.875rem', fontWeight: 500 }}>
                  {method.method}
                </span>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: method.color }}>
                  {method.percentage}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-[rgba(30,34,48,0.8)] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${method.percentage}%` }}
                  transition={{ delay: 0.6 + index * 0.05, duration: 0.8 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: method.color }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
