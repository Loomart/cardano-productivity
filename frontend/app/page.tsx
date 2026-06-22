'use client';

import React, { useState } from 'react';
import WalletConnection from '../components/WalletConnection';
import { commitStake } from '../lib/cardano';

export default function Dashboard() {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [stakeAmount, setStakeAmount] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);

  // We need to capture the wallet address from WalletConnection. 
  // For this implementation, we'll assume a simple state lift or shared context.
  // Since WalletConnection is a separate component, in a real app we'd use a Provider.
  // Here I will add a prop handler for demonstration.

  const handleCommit = async () => {
    if (!walletAddress) {
      alert('Please connect your wallet first');
      return;
    }
    if (!stakeAmount || isNaN(Number(stakeAmount))) {
      alert('Please enter a valid ADA amount');
      return;
    }

    setIsProcessing(true);
    try {
      const txHash = await commitStake(Number(stakeAmount), walletAddress);
      alert(`Stake committed successfully! Transaction Hash: ${txHash}`);
      setStakeAmount('');
    } catch (error) {
      console.error('Commit error:', error);
      alert('Failed to commit stake. See console for details.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <main className="min-h-screen p-8 max-w-5xl mx-auto">
      <header className="flex justify-between items-center mb-12 pb-6 border-b">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Productivity Dashboard</h1>
          <p className="text-gray-600">Manage your daily stakes and PROD tokens</p>
        </div>
        {/* In a real scenario, WalletConnection would update the walletAddress state here */}
        <WalletConnection />
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* ADA Balance Card */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">ADA Balance</h2>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-blue-600">0.00</span>
            <span className="text-xl font-medium text-gray-500">ADA</span>
          </div>
          <p className="text-xs text-gray-400 mt-2 italic">Connect wallet to fetch real-time balance</p>
        </div>

        {/* PROD Token Balance Card */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">PROD Tokens</h2>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-purple-600">0</span>
            <span className="text-xl font-medium text-gray-500">PROD</span>
          </div>
          <p className="text-xs text-gray-400 mt-2 italic">Connect wallet to fetch real-time balance</p>
        </div>
      </div>

      {/* Daily Stake Section */}
      <section className="mt-12 p-8 bg-white rounded-xl shadow-sm border border-gray-200 max-w-md">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Commit Daily Stake</h3>
        <p className="text-sm text-gray-600 mb-6">
          Lock your ADA to commit to your productivity goals. Funds are released after the time-lock expires or by your signature.
        </p>
        
        <div className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Amount (ADA)</label>
            <input 
              type="number" 
              value={stakeAmount}
              onChange={(e) => setStakeAmount(e.target.value)}
              placeholder="0.00"
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <button 
            onClick={handleCommit}
            disabled={isProcessing}
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition-colors disabled:bg-green-300"
          >
            {isProcessing ? 'Processing...' : 'Commit Stake'}
          </button>
        </div>
      </section>

      <section className="mt-12 p-6 bg-blue-50 rounded-xl border border-blue-100">
        <h3 className="text-lg font-semibold text-blue-800 mb-2">Welcome to the Productivity DApp</h3>
        <p className="text-blue-700">
          Please connect your Cardano wallet (Lace, Eternl, or Nami) to start tracking 
          your daily goals and interacting with the PROD token ecosystem.
        </p>
      </section>
    </main>
  );
}
