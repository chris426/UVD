'use client';

import { motion } from 'framer-motion';

interface NFT {
  id: number;
  name: string;
  image: string;
}

interface NFTGalleryProps {
  nfts: NFT[];
}

export function NFTGallery({ nfts }: NFTGalleryProps) {
  if (nfts.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-dark-800 rounded-xl p-8 border border-dark-700 text-center"
      >
        <p className="text-gray-400">No tienes NFTs aún</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 }}
      className="bg-dark-800 rounded-xl p-6 border border-dark-700"
    >
      <h2 className="text-2xl font-bold mb-6">Tus NFTs</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {nfts.map((nft, index) => (
          <motion.div
            key={nft.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 + index * 0.1 }}
            whileHover={{ scale: 1.05, y: -4 }}
            className="bg-dark-900 rounded-lg p-4 border border-dark-700 hover:border-purple-500 transition-all cursor-pointer"
          >
            <div className="aspect-square bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-lg mb-3 flex items-center justify-center">
              <span className="text-4xl">🖼️</span>
            </div>
            <h3 className="font-semibold text-lg">{nft.name}</h3>
            <p className="text-sm text-gray-400 mt-1">ID: #{nft.id}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

