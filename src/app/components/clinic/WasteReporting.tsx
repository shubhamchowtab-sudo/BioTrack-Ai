import { motion } from 'motion/react';
import { Plus, Camera, Weight, Tag } from 'lucide-react';
import GlassCard from '../GlassCard';
import { useState } from 'react';

export default function WasteReporting() {
  const [selectedCategory, setSelectedCategory] = useState('');

  const categories = [
    { id: 'infectious', name: 'Infectious', color: '#ff4444', icon: '🦠' },
    { id: 'sharps', name: 'Sharps', color: '#ffaa00', icon: '💉' },
    { id: 'plastic', name: 'Plastic', color: '#00d4ff', icon: '♻️' },
    { id: 'chemical', name: 'Chemical', color: '#ff00ff', icon: '🧪' }
  ];

  const recentReports = [
    { id: '#WR-1243', category: 'Infectious', weight: '15.2 kg', time: '2 hours ago', status: 'pending' },
    { id: '#WR-1242', category: 'Sharps', weight: '8.5 kg', time: '5 hours ago', status: 'verified' },
    { id: '#WR-1241', category: 'Plastic', weight: '22.1 kg', time: '1 day ago', status: 'verified' }
  ];

  return (
    <div className="min-h-full bg-gradient-to-br from-[#0a0d14] via-[#1a1d29] to-[#0f1219] px-6 py-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-[#e4e7ec] mb-1" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
          Waste Reporting
        </h1>
        <p className="text-[#9ca3af]" style={{ fontSize: '0.875rem' }}>
          Report biomedical waste disposal
        </p>
      </motion.div>

      <GlassCard delay={0.1} className="p-5 mb-6">
        <h2 className="text-[#e4e7ec] mb-4" style={{ fontSize: '1.125rem', fontWeight: 600 }}>
          Select Category
        </h2>

        <div className="grid grid-cols-2 gap-3 mb-6">
          {categories.map((category, index) => (
            <motion.button
              key={category.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category.id)}
              className={`p-4 rounded-2xl border-2 transition-all ${
                selectedCategory === category.id
                  ? 'border-[rgba(0,255,136,0.5)] bg-[rgba(0,255,136,0.1)]'
                  : 'border-[rgba(0,255,136,0.15)] bg-[rgba(30,34,48,0.4)]'
              }`}
            >
              <div className="text-3xl mb-2">{category.icon}</div>
              <div className="text-[#e4e7ec]" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                {category.name}
              </div>
            </motion.button>
          ))}
        </div>

        <div className="space-y-3 mb-6">
          <div>
            <label className="block mb-2 text-[#e4e7ec]" style={{ fontSize: '0.875rem', fontWeight: 500 }}>
              Weight (kg)
            </label>
            <div className="relative">
              <Weight className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9ca3af]" />
              <input
                type="number"
                placeholder="0.0"
                className="w-full h-12 pl-12 pr-4 rounded-xl bg-[rgba(30,34,48,0.6)] border border-[rgba(0,255,136,0.15)] text-[#e4e7ec] placeholder:text-[#6b7280] focus:border-[#00ff88] focus:outline-none focus:ring-2 focus:ring-[rgba(0,255,136,0.3)] transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 text-[#e4e7ec]" style={{ fontSize: '0.875rem', fontWeight: 500 }}>
              Notes
            </label>
            <div className="relative">
              <Tag className="absolute left-4 top-4 w-5 h-5 text-[#9ca3af]" />
              <textarea
                placeholder="Additional information..."
                className="w-full h-24 pl-12 pr-4 pt-3 rounded-xl bg-[rgba(30,34,48,0.6)] border border-[rgba(0,255,136,0.15)] text-[#e4e7ec] placeholder:text-[#6b7280] focus:border-[#00ff88] focus:outline-none focus:ring-2 focus:ring-[rgba(0,255,136,0.3)] transition-all resize-none"
              />
            </div>
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          className="w-full h-12 rounded-xl border-2 border-dashed border-[rgba(0,255,136,0.3)] text-[#00ff88] flex items-center justify-center gap-2 hover:bg-[rgba(0,255,136,0.05)] transition-all"
          style={{ fontWeight: 600, fontSize: '0.875rem' }}
        >
          <Camera className="w-5 h-5" />
          Add Photo
        </motion.button>
      </GlassCard>

      <GlassCard delay={0.2} className="p-5 mb-6">
        <h2 className="text-[#e4e7ec] mb-4" style={{ fontSize: '1.125rem', fontWeight: 600 }}>
          Recent Reports
        </h2>

        <div className="space-y-3">
          {recentReports.map((report, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="flex items-center justify-between p-3 rounded-xl bg-[rgba(20,23,35,0.4)] border border-[rgba(0,255,136,0.08)]"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[#e4e7ec]" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                    {report.id}
                  </span>
                  <span
                    className="px-2 py-0.5 rounded-full"
                    style={{
                      fontSize: '0.625rem',
                      fontWeight: 600,
                      backgroundColor: report.status === 'verified' ? 'rgba(0,255,136,0.2)' : 'rgba(255,170,0,0.2)',
                      color: report.status === 'verified' ? '#00ff88' : '#ffaa00'
                    }}
                  >
                    {report.status}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-[#9ca3af]" style={{ fontSize: '0.75rem' }}>
                  <span>{report.category}</span>
                  <span>•</span>
                  <span>{report.weight}</span>
                  <span>•</span>
                  <span>{report.time}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>

      <motion.button
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        whileTap={{ scale: 0.95 }}
        className="w-full h-14 rounded-2xl bg-gradient-to-r from-[#00ff88] to-[#00d4ff] text-[#0a0d14] flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(0,255,136,0.4)]"
        style={{ fontWeight: 600, fontSize: '0.9375rem' }}
      >
        <Plus className="w-5 h-5" />
        Submit Report
      </motion.button>
    </div>
  );
}
