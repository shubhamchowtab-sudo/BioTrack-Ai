import { motion } from 'motion/react';
import { FileText, CheckCircle2, Clock, AlertCircle, Search, Filter } from 'lucide-react';
import GlassCard from '../GlassCard';

export default function TreatmentLogs() {
  const logs = [
    {
      id: 'TL-8742',
      type: 'Infectious Waste',
      weight: '145 kg',
      method: 'Autoclave',
      status: 'completed',
      timestamp: '2 hours ago',
      operator: 'Sarah Chen',
      duration: '45 mins'
    },
    {
      id: 'TL-8741',
      type: 'Sharps',
      weight: '68 kg',
      method: 'Encapsulation',
      status: 'completed',
      timestamp: '3 hours ago',
      operator: 'David Park',
      duration: '32 mins'
    },
    {
      id: 'TL-8740',
      type: 'Chemical Waste',
      weight: '52 kg',
      method: 'Neutralization',
      status: 'processing',
      timestamp: '4 hours ago',
      operator: 'Emily Rodriguez',
      duration: '25 mins elapsed'
    },
    {
      id: 'TL-8739',
      type: 'Plastic',
      weight: '125 kg',
      method: 'Autoclave',
      status: 'completed',
      timestamp: '5 hours ago',
      operator: 'Michael Lee',
      duration: '50 mins'
    },
    {
      id: 'TL-8738',
      type: 'Infectious Waste',
      weight: '158 kg',
      method: 'Incineration',
      status: 'completed',
      timestamp: '6 hours ago',
      operator: 'Sarah Chen',
      duration: '1h 15m'
    },
    {
      id: 'TL-8737',
      type: 'Chemical Waste',
      weight: '48 kg',
      method: 'Neutralization',
      status: 'verified',
      timestamp: '7 hours ago',
      operator: 'David Park',
      duration: '28 mins'
    },
    {
      id: 'TL-8736',
      type: 'Sharps',
      weight: '72 kg',
      method: 'Encapsulation',
      status: 'completed',
      timestamp: '8 hours ago',
      operator: 'Emily Rodriguez',
      duration: '35 mins'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return CheckCircle2;
      case 'verified': return CheckCircle2;
      case 'processing': return Clock;
      case 'pending': return AlertCircle;
      default: return FileText;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return '#00ff88';
      case 'verified': return '#00d4ff';
      case 'processing': return '#ffaa00';
      case 'pending': return '#ff4444';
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
          Treatment Logs
        </h1>
        <p className="text-[#9ca3af]" style={{ fontSize: '0.875rem' }}>
          Processing history & records
        </p>
      </motion.div>

      <div className="flex gap-3 mb-6">
        <GlassCard delay={0.1} className="flex-1 p-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9ca3af]" />
            <input
              type="text"
              placeholder="Search logs..."
              className="w-full h-10 pl-10 pr-3 bg-transparent text-[#e4e7ec] placeholder:text-[#6b7280] focus:outline-none"
              style={{ fontSize: '0.875rem' }}
            />
          </div>
        </GlassCard>
        <GlassCard delay={0.15} className="p-3">
          <button className="w-10 h-10 flex items-center justify-center">
            <Filter className="w-5 h-5 text-[#00ff88]" />
          </button>
        </GlassCard>
      </div>

      <div className="grid grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Today', count: '34', color: '#00ff88' },
          { label: 'Processing', count: '3', color: '#ffaa00' },
          { label: 'Completed', count: '31', color: '#00d4ff' },
          { label: 'Verified', count: '28', color: '#ff00ff' }
        ].map((stat, index) => (
          <GlassCard key={index} delay={0.2 + index * 0.05} className="p-3 text-center">
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: stat.color }}>
              {stat.count}
            </div>
            <div className="text-[#9ca3af]" style={{ fontSize: '0.6875rem' }}>
              {stat.label}
            </div>
          </GlassCard>
        ))}
      </div>

      <div className="space-y-3">
        {logs.map((log, index) => {
          const StatusIcon = getStatusIcon(log.status);
          const statusColor = getStatusColor(log.status);

          return (
            <GlassCard key={index} delay={0.3 + index * 0.03} className="p-4">
              <div className="flex items-start gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: `linear-gradient(135deg, ${statusColor}30, ${statusColor}15)`,
                    boxShadow: `0 0 15px ${statusColor}20`
                  }}
                >
                  <StatusIcon className="w-5 h-5" style={{ color: statusColor }} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[#e4e7ec]" style={{ fontSize: '0.9375rem', fontWeight: 600 }}>
                          {log.id}
                        </span>
                        <span
                          className="px-2 py-0.5 rounded-full capitalize"
                          style={{
                            fontSize: '0.625rem',
                            fontWeight: 600,
                            backgroundColor: `${statusColor}20`,
                            color: statusColor
                          }}
                        >
                          {log.status}
                        </span>
                      </div>
                      <div className="text-[#9ca3af]" style={{ fontSize: '0.75rem' }}>
                        {log.type} • {log.weight}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[#9ca3af]" style={{ fontSize: '0.75rem' }}>
                        {log.timestamp}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 p-2.5 rounded-lg bg-[rgba(20,23,35,0.4)]">
                    <div>
                      <div className="text-[#9ca3af] mb-0.5" style={{ fontSize: '0.6875rem' }}>
                        Method
                      </div>
                      <div className="text-[#e4e7ec]" style={{ fontSize: '0.8125rem', fontWeight: 500 }}>
                        {log.method}
                      </div>
                    </div>
                    <div>
                      <div className="text-[#9ca3af] mb-0.5" style={{ fontSize: '0.6875rem' }}>
                        Duration
                      </div>
                      <div className="text-[#e4e7ec]" style={{ fontSize: '0.8125rem', fontWeight: 500 }}>
                        {log.duration}
                      </div>
                    </div>
                    <div>
                      <div className="text-[#9ca3af] mb-0.5" style={{ fontSize: '0.6875rem' }}>
                        Operator
                      </div>
                      <div className="text-[#e4e7ec]" style={{ fontSize: '0.8125rem', fontWeight: 500 }}>
                        {log.operator}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 text-center"
      >
        <button className="text-[#00ff88] hover:text-[#00d4ff] transition-colors" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
          Load More Logs
        </button>
      </motion.div>
    </div>
  );
}
