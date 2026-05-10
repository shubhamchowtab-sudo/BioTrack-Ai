import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function GlassCard({ children, className = '', delay = 0 }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className={`rounded-2xl bg-[rgba(30,34,48,0.4)] border border-[rgba(0,255,136,0.15)] backdrop-blur-xl shadow-lg ${className}`}
    >
      {children}
    </motion.div>
  );
}
