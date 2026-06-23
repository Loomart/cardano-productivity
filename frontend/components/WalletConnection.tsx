'use client';

import React, { useState, useEffect } from 'react';
import { useWallet } from '@meshsdk/react';

export default function WalletConnection() {
  const { connect, disconnect, wallet } = useWallet();
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);

  // Update the displayed address if the wallet is already connected on load
  useEffect(() => {
    const updateAddress = async () => {
      if (wallet) {
        try {
          const address = await wallet.getPaymentAddress();
          setWalletAddress(address);
        } catch (e) {
          console.error('Error fetching initial address:', e);
        }
      }
    };
    updateAddress();
  }, [wallet]);

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      await connect();
      const address = await wallet.getPaymentAddress();
      setWalletAddress(address);
    } catch (error) {
      console.error('Error connecting wallet:', error);
      alert('Failed to connect wallet. Please ensure a Cardano wallet extension is installed.');
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = async () => {
    try {
      await disconnect();
      setWalletAddress(null);
    } catch (error) {
      console.error('Error disconnecting wallet:', error);
    }
  };

  return (
    <div className="flex items-center gap-4">
      {!walletAddress ? (
        <button
          onClick={handleConnect}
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
            onClick={handleDisconnect}
            className="text-sm text-red-600 hover:underline"
          >
            Disconnect
          </button>
        </div>
      )}
    </div>
  );
}
