import { motion } from 'motion/react';
import { Activity, Zap, CheckCircle2, AlertTriangle, TrendingUp } from 'lucide-react';
import StatCard from '../StatCard';
import GlassCard from '../GlassCard';

export default function TreatmentHome() {
  const processingStages = [
    { stage: 'Receiving', count: 12, color: '#00d4ff', status: 'active' },
    { stage: 'Sorting', count: 8, color: '#00ff88', status: 'active' },
    { stage: 'Treatment', count: 15, color: '#ffaa00', status: 'active' },
    { stage: 'Disposal', count: 5, color: '#ff00ff', status: 'active' },
    { stage: 'Complete', count: 34, color: '#00ff88', status: 'complete' }
  ];

  const activeProcesses = [
    {
      id: 'TP-2847',
      type: 'Infectious Waste',
      method: 'Autoclave',
      progress: 68,
      timeRemaining: '22 mins',
      temperature: '134°C'
    },
    {
      id: 'TP-2846',
      type: 'Chemical Waste',
      method: 'Neutralization',
      progress: 45,
      timeRemaining: '35 mins',
      temperature: '85°C'
    },
    {
      id: 'TP-2845',
      type: 'Sharps',
      method: 'Encapsulation',
      progress: 90,
      timeRemaining: '8 mins',
      temperature: 'N/A'
    }
  ];

  return (
    <div className="min-h-full bg-gradient-to-br from-[#0a0d14] via-[#1a1d29] to-[#0f1219] px-6 py-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-[#e4e7ec] mb-1" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
          Processing
        </h1>
        <p className="text-[#9ca3af]" style={{ fontSize: '0.875rem' }}>
          BioTreat Facility Alpha
        </p>
      </motion.div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <StatCard
          icon={Activity}
          label="Today's Volume"
          value="2.4 tons"
          change="+15.2%"
          trend="up"
          color="#00ff88"
          delay={0.1}
        />
        <StatCard
          icon={Zap}
          label="Processing"
          value="15"
          change="+3"
          trend="up"
          color="#ffaa00"
          delay={0.15}
        />
      </div>

      <GlassCard delay={0.2} className="p-5 mb-6">
        <h2 className="text-[#e4e7ec] mb-4" style={{ fontSize: '1.125rem', fontWeight: 600 }}>
          Processing Pipeline
        </h2>

        <div className="space-y-3">
          {processingStages.map((stage, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              className="flex items-center justify-between p-3 rounded-xl bg-[rgba(20,23,35,0.4)] border border-[rgba(0,255,136,0.08)]"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${stage.color}25, ${stage.color}15)`,
                    boxShadow: `0 0 15px ${stage.color}20`
                  }}
                >
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: stage.color }}
                  />
                </div>
                <div>
                  <div className="text-[#e4e7ec] mb-0.5" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                    {stage.stage}
                  </div>
                  <div className="text-[#9ca3af]" style={{ fontSize: '0.75rem' }}>
                    {stage.status === 'active' ? 'In progress' : 'Completed'}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[#e4e7ec]" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                  {stage.count}
                </div>
                <div className="text-[#9ca3af]" style={{ fontSize: '0.6875rem' }}>
                  batches
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>

      <GlassCard delay={0.4} className="p-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[#e4e7ec]" style={{ fontSize: '1.125rem', fontWeight: 600 }}>
            Active Treatments
          </h2>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-[#ffaa00] animate-pulse" />
            <span className="text-[#ffaa00]" style={{ fontSize: '0.75rem', fontWeight: 600 }}>
              {activeProcesses.length} Running
            </span>
          </div>
        </div>

        <div className="space-y-4">
          {activeProcesses.map((process, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="p-4 rounded-2xl bg-[rgba(20,23,35,0.6)] border border-[rgba(0,255,136,0.1)]"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="text-[#e4e7ec] mb-0.5" style={{ fontSize: '0.9375rem', fontWeight: 600 }}>
                    {process.type}
                  </div>
                  <div className="text-[#9ca3af]" style={{ fontSize: '0.75rem' }}>
                    {process.id} • {process.method}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[#00ff88]" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                    {process.timeRemaining}
                  </div>
                  <div className="text-[#9ca3af]" style={{ fontSize: '0.6875rem' }}>
                    remaining
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[rgba(255,170,0,0.2)]">
                  <Zap className="w-3.5 h-3.5 text-[#ffaa00]" />
                  <span className="text-[#ffaa00]" style={{ fontSize: '0.75rem', fontWeight: 600 }}>
                    {process.temperature}
                  </span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2 text-[#9ca3af]" style={{ fontSize: '0.75rem' }}>
                  <span>Progress</span>
                  <span>{process.progress}%</span>
                </div>
                <div className="h-2 rounded-full bg-[rgba(30,34,48,0.8)] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${process.progress}%` }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.8 }}
                    className="h-full rounded-full bg-gradient-to-r from-[#ffaa00] to-[#ff00ff]"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>

      <div className="grid grid-cols-2 gap-4">
        <GlassCard delay={0.6} className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="w-5 h-5 text-[#00ff88]" />
            <span className="text-[#e4e7ec]" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
              Efficiency
            </span>
          </div>
          <div className="text-[#00ff88] mb-1" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
            94.2%
          </div>
          <div className="text-[#9ca3af]" style={{ fontSize: '0.75rem' }}>
            Last 24 hours
          </div>
        </GlassCard>

        <GlassCard delay={0.65} className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-[#00d4ff]" />
            <span className="text-[#e4e7ec]" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
              Throughput
            </span>
          </div>
          <div className="text-[#00d4ff] mb-1" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
            156 kg/h
          </div>
          <div className="text-[#9ca3af]" style={{ fontSize: '0.75rem' }}>
            Current rate
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
