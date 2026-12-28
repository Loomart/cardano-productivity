'use client';

import React, { useState, useEffect } from 'react';
import { useWallet } from '@meshsdk/react';
import { getSafeAddress } from '../lib/utils'

export default function WalletConnection() {
  const { connect, disconnect, wallet } = useWallet();
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);

  // Sincronización automática con la utilidad segura
  useEffect(() => {
    const sync = async () => {
      const addr = await getSafeAddress(wallet);
      setWalletAddress(addr);
    };
    sync();
  }, [wallet]);

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      // 'undefined as any' para que el selector de wallets se abra sin errores de tipos
      await connect(undefined as unknown as string);
    } catch (error) {
      console.error('Error:', error);
      alert('Error conectando a la billetera');
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = async () => {
    await disconnect();
    setWalletAddress(null);
  };

  return (
    <div className="p-4 border rounded-xl bg-white dark:bg-gray-8/0 shadow-sm">
      {!walletAddress ? (
        <button
          onClick={handleConnect}
          disabled={isConnecting}
          className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all disabled:opacity-50"
        >
          {isConnecting ? 'Conectando...' : 'Conectar Billetera'}
        </button>
      ) : (
        <div className="flex flex-col gap-2">
          <span className="text-xs font-mono bg-gray-100 dark:bg-gray-700 py-1 px-2 rounded truncate text-blue-600 dark:text-blue-400 select-all">
            {walletAddress}
          </span>
          <button
            onClick={handleDisconnect}
            className="text-xs text-red-500 hover:text-red-700 font-bold transition-colors"
          >
            Desconectar
          </button>
        </div>
      )}
    </div>
  );
}
