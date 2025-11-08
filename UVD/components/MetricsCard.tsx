'use client';

import { motion } from 'framer-motion';

interface MetricsCardProps {
  title: string;
  value: string | number;
  icon: string;
  delay?: number;
}

export function MetricsCard({ title, value, icon, delay = 0 }: MetricsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ scale: 1.02, y: -4 }}
      className="bg-dark-800 rounded-xl p-6 border border-dark-700 hover:border-blue-500 transition-all cursor-pointer"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wide">
          {title}
        </h3>
        <span className="text-2xl">{icon}</span>
      </div>
      <p className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
        {value}
      </p>
    </motion.div>
  );
}

