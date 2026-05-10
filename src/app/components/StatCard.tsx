import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';
import GlassCard from './GlassCard';

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down';
  color?: string;
  delay?: number;
}

export default function StatCard({
  icon: Icon,
  label,
  value,
  change,
  trend,
  color = '#00ff88',
  delay = 0
}: StatCardProps) {
  return (
    <GlassCard delay={delay} className="p-4">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-[#9ca3af] mb-1" style={{ fontSize: '0.75rem' }}>
            {label}
          </p>
          <h3 className="text-[#e4e7ec] mb-2" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
            {value}
          </h3>
          {change && (
            <div className="flex items-center gap-1">
              <span
                className={trend === 'up' ? 'text-[#00ff88]' : 'text-[#ff4444]'}
                style={{ fontSize: '0.75rem', fontWeight: 600 }}
              >
                {change}
              </span>
              <span className="text-[#6b7280]" style={{ fontSize: '0.6875rem' }}>
                vs last week
              </span>
            </div>
          )}
        </div>
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${color}20, ${color}10)`,
            boxShadow: `0 0 20px ${color}30`
          }}
        >
          <Icon className="w-6 h-6" style={{ color }} />
        </div>
      </div>
    </GlassCard>
  );
}
