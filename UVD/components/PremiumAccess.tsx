'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { useAccount } from 'wagmi';

export function PremiumAccess() {
  const { isConnected } = useAccount();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handlePremiumAccess = async () => {
    if (!isConnected) {
      setMessage('Por favor conecta tu wallet primero');
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      // Aquí se integraría con x402 para procesar el pago
      // Por ahora simulamos la llamada
      const response = await fetch('/api/premium', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        setMessage('¡Acceso premium activado! ' + data.secret);
      } else {
        setMessage('Error al acceder al contenido premium');
      }
    } catch (error) {
      console.error('Error:', error);
      setMessage('Error al procesar la solicitud');
    } finally {
      setLoading(false);
    }
  };

  const handleBoost = async () => {
    if (!isConnected) {
      setMessage('Por favor conecta tu wallet primero');
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch('/api/boost', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action: 'boost' }),
      });

      if (response.ok) {
        const data = await response.json();
        setMessage(`¡${data.message}! Multiplicador: ${data.multiplier}x`);
      } else {
        setMessage('Error al activar el boost');
      }
    } catch (error) {
      console.error('Error:', error);
      setMessage('Error al procesar la solicitud');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9 }}
      className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-xl p-6 border border-blue-500/30"
    >
      <h2 className="text-2xl font-bold mb-4">Acceso Premium</h2>
      <p className="text-gray-300 mb-6">
        Desbloquea funciones exclusivas y boosts para mejorar tu experiencia en Ultravioleta DAO
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handlePremiumAccess}
          disabled={loading || !isConnected}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg font-medium transition-colors"
        >
          {loading ? 'Procesando...' : 'Acceso Premium ($0.01)'}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleBoost}
          disabled={loading || !isConnected}
          className="px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg font-medium transition-colors"
        >
          {loading ? 'Procesando...' : 'Boost XP ($0.05)'}
        </motion.button>
      </div>

      {message && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 p-3 bg-dark-800 rounded-lg border border-blue-500/30"
        >
          <p className="text-sm text-gray-300">{message}</p>
        </motion.div>
      )}

      <p className="text-xs text-gray-400 mt-4">
        * Los pagos se procesan mediante x402 usando el facilitador oficial de Ultravioleta DAO
      </p>
    </motion.div>
  );
}

