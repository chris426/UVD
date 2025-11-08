'use client';

import { motion } from 'framer-motion';
import { formatAddress } from '@/lib/utils';

interface WalletConnectButtonProps {
  isConnected: boolean;
  address?: string;
  onConnect: () => void;
  onDisconnect: () => void;
}

export function WalletConnectButton({
  isConnected,
  address,
  onConnect,
  onDisconnect,
}: WalletConnectButtonProps) {
  if (isConnected && address) {
    return (
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onDisconnect}
        className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg font-medium transition-colors flex items-center gap-2"
      >
        <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></div>
        {formatAddress(address)}
      </motion.button>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onConnect}
      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-colors"
    >
      Conectar Wallet
    </motion.button>
  );
}

