'use client';

import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { motion } from 'framer-motion';
import { WalletConnectButton } from '@/components/WalletConnectButton';
import { MetricsCard } from '@/components/MetricsCard';
import { NFTGallery } from '@/components/NFTGallery';
import { PremiumAccess } from '@/components/PremiumAccess';
import { useEffect, useState } from 'react';

interface UserMetrics {
  balance: string;
  nfts: Array<{ id: number; name: string; image: string }>;
  daysWithoutSelling: number;
  experience: number;
  rank: string;
  camp: string;
  level: number;
}

export default function Home() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();
  const [metrics, setMetrics] = useState<UserMetrics | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isConnected && address) {
      fetchMetrics(address);
    }
  }, [isConnected, address]);

  const fetchMetrics = async (userAddress: string) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/metrics/${userAddress}`);
      const data = await response.json();
      setMetrics(data);
    } catch (error) {
      console.error('Error fetching metrics:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                Ultravioleta DAO
              </h1>
              <p className="text-gray-400 mt-2">Dashboard de Gamificación y Reputación</p>
            </div>
            <WalletConnectButton
              isConnected={isConnected}
              address={address}
              onConnect={() => connect({ connector: connectors[0] })}
              onDisconnect={disconnect}
            />
          </div>
        </motion.header>

        {/* Content */}
        {!isConnected ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <h2 className="text-2xl font-semibold mb-4">
              Conecta tu wallet para comenzar
            </h2>
            <p className="text-gray-400 mb-8">
              Visualiza tu balance, NFTs, experiencia y ranking en Ultravioleta DAO
            </p>
            <button
              onClick={() => connect({ connector: connectors[0] })}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-colors"
            >
              Conectar Wallet
            </button>
          </motion.div>
        ) : loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            <p className="mt-4 text-gray-400">Cargando métricas...</p>
          </div>
        ) : metrics ? (
          <div className="space-y-6">
            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricsCard
                title="Balance $UVD"
                value={metrics.balance}
                icon="💰"
                delay={0.1}
              />
              <MetricsCard
                title="Experiencia (XP)"
                value={metrics.experience.toLocaleString()}
                icon="⭐"
                delay={0.2}
              />
              <MetricsCard
                title="Días sin vender"
                value={metrics.daysWithoutSelling}
                icon="📅"
                delay={0.3}
              />
              <MetricsCard
                title="Nivel"
                value={metrics.level}
                icon="🎯"
                delay={0.4}
              />
            </div>

            {/* Rank and Camp */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-dark-800 rounded-xl p-6 border border-dark-700"
              >
                <h3 className="text-lg font-semibold mb-2">Ranking</h3>
                <p className="text-3xl font-bold text-blue-400">{metrics.rank}</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-dark-800 rounded-xl p-6 border border-dark-700"
              >
                <h3 className="text-lg font-semibold mb-2">Campamento</h3>
                <p className="text-3xl font-bold text-purple-400">{metrics.camp}</p>
              </motion.div>
            </div>

            {/* NFTs Gallery */}
            <NFTGallery nfts={metrics.nfts} />

            {/* Premium Access */}
            <PremiumAccess />
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-400">No se pudieron cargar las métricas</p>
          </div>
        )}
      </div>
    </main>
  );
}

