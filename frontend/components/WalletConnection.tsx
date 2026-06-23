'use client';

import React, { useState } from 'react';
import { MeshWallet } from '@meshsdk/core';

export default function WalletConnection() {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);

  const connectWallet = async () => {
    setIsConnecting(true);
    try {
      // Mesh SDK provides a unified way to connect to Lace, Eternl, Nami etc.
      // Changed from MeshPaymentWallet to MeshWallet based on the module exports
      const wallet = await MeshWallet.enable();
      const address = await wallet.getPaymentAddress();
      setWalletAddress(address);
    } catch (error) {
      console.error('Error connecting wallet:', error);
      alert('Failed to connect wallet. Please ensure a Cardano wallet extension is installed.');
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectWallet = () => {
    setWalletAddress(null);
  };

  return (
    <div className="flex items-center gap-4">
      {!walletAddress ? (
        <button
          onClick={connectWallet}
          disabled={isConnecting}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors disabled:bg-blue-400"
        >
          {isConnecting ? 'Connecting...' : 'Connect Wallet'}
        </button>
      ) : (
        <div className="flex items-center gap-3">
          <span className="text-sm font-mono bg-gray-200 px-3 py-1 rounded-full truncate max-w-[200px]">
            {walletAddress}
          </span>
          <button
            onClick={disconnectWallet}
            className="text-sm text-red-600 hover:underline"
          >
            Disconnect
          </button>
        </div>
      )}
    </div>
  );
}
