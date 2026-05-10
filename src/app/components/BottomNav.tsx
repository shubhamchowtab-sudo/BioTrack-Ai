import { NavLink } from 'react-router';
import { Home, MapPin, Activity, Settings } from 'lucide-react';
import { motion } from 'motion/react';

interface NavItem {
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}

interface BottomNavProps {
  items: NavItem[];
}

export default function BottomNav({ items }: BottomNavProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[rgba(20,23,35,0.95)] border-t border-[rgba(0,255,136,0.15)] backdrop-blur-xl z-50 safe-area-inset-bottom">
      <div className="flex items-center justify-around h-20 px-4">
        {items.map((item, index) => (
          <NavLink
            key={index}
            to={item.to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 flex-1 h-full relative ${
                isActive ? 'text-[#00ff88]' : 'text-[#6b7280]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-x-4 top-0 h-0.5 bg-gradient-to-r from-transparent via-[#00ff88] to-transparent rounded-full"
                    transition={{ type: 'spring', duration: 0.6 }}
                  />
                )}
                <item.icon className={`w-6 h-6 ${isActive ? 'drop-shadow-[0_0_8px_rgba(0,255,136,0.6)]' : ''}`} />
                <span style={{ fontSize: '0.6875rem', fontWeight: isActive ? 600 : 500 }}>
                  {item.label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </div>
  );
}
