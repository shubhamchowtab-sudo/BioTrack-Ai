import { motion } from 'motion/react';
import { Activity, Mail, Lock, ArrowRight } from 'lucide-react';
import { useState } from 'react';

interface LoginScreenProps {
  onLogin: () => void;
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="size-full bg-gradient-to-br from-[#0a0d14] via-[#1a1d29] to-[#0f1219] flex flex-col overflow-hidden relative">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#00ff88] rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#00d4ff] rounded-full blur-[120px]" />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 text-center"
        >
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#00ff88] to-[#00d4ff] flex items-center justify-center shadow-[0_0_40px_rgba(0,255,136,0.4)]">
            <Activity className="w-8 h-8 text-[#0a0d14]" strokeWidth={2.5} />
          </div>
          <h1 className="text-3xl mb-2" style={{ fontWeight: 700, color: '#e4e7ec' }}>
            Welcome Back
          </h1>
          <p className="text-[#9ca3af]" style={{ fontSize: '0.875rem' }}>
            Sign in to access BioTrack AI
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          onSubmit={handleSubmit}
          className="w-full max-w-sm"
        >
          <div className="space-y-4">
            <div>
              <label className="block mb-2 text-[#e4e7ec]" style={{ fontSize: '0.875rem', fontWeight: 500 }}>
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9ca3af]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="demo@biotrack.ai"
                  className="w-full h-14 pl-12 pr-4 rounded-2xl bg-[rgba(30,34,48,0.4)] border border-[rgba(0,255,136,0.15)] text-[#e4e7ec] placeholder:text-[#6b7280] focus:border-[#00ff88] focus:outline-none focus:ring-2 focus:ring-[rgba(0,255,136,0.3)] transition-all backdrop-blur-xl"
                  style={{ fontSize: '0.9375rem' }}
                />
              </div>
            </div>

            <div>
              <label className="block mb-2 text-[#e4e7ec]" style={{ fontSize: '0.875rem', fontWeight: 500 }}>
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9ca3af]" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-14 pl-12 pr-4 rounded-2xl bg-[rgba(30,34,48,0.4)] border border-[rgba(0,255,136,0.15)] text-[#e4e7ec] placeholder:text-[#6b7280] focus:border-[#00ff88] focus:outline-none focus:ring-2 focus:ring-[rgba(0,255,136,0.3)] transition-all backdrop-blur-xl"
                  style={{ fontSize: '0.9375rem' }}
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full h-14 mt-6 rounded-2xl bg-gradient-to-r from-[#00ff88] to-[#00d4ff] text-[#0a0d14] flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(0,255,136,0.4)] hover:shadow-[0_0_40px_rgba(0,255,136,0.6)] transition-all active:scale-95"
            style={{ fontWeight: 600, fontSize: '0.9375rem' }}
          >
            Sign In
            <ArrowRight className="w-5 h-5" />
          </button>

          <div className="mt-6 text-center">
            <button
              type="button"
              className="text-[#00ff88] hover:text-[#00d4ff] transition-colors"
              style={{ fontSize: '0.875rem' }}
            >
              Forgot password?
            </button>
          </div>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-8 grid grid-cols-3 gap-4 w-full max-w-sm"
        >
          {[
            { label: 'Clinic', role: 'Hospital Dashboard' },
            { label: 'Collection', role: 'Logistics Hub' },
            { label: 'Treatment', role: 'Processing Center' }
          ].map((item, i) => (
            <div
              key={i}
              className="text-center p-3 rounded-xl bg-[rgba(30,34,48,0.3)] border border-[rgba(0,255,136,0.1)] backdrop-blur-sm"
            >
              <div className="text-[#00ff88]" style={{ fontSize: '0.75rem', fontWeight: 600 }}>
                {item.label}
              </div>
              <div className="text-[#6b7280] mt-1" style={{ fontSize: '0.625rem' }}>
                {item.role}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
