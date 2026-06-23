'use client';

import React, { useState } from 'react';
import WalletConnection from '../components/WalletConnection';
import { commitStake, claimStake, payCustomizationFee } from '../lib/cardano';
import { useWallet } from '@meshsdk/react';

export default function Dashboard() {
  const { wallet } = useWallet();
  const [stakeAmount, setStakeAmount] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isClaiming, setIsClaiming] = useState(false);
  const [isCustomising, setIsCustomising] = useState(false);
  const [themeLevel, setThemeLevel] = useState(0);

  const handleCommit = async () => {
    if (!wallet) {
      alert('Please connect your wallet first');
      return;
    }
    if (!stakeAmount || isNaN(Number(stakeAmount))) {
      alert('Please enter a valid ADA amount');
      return;
    }

    setIsProcessing(true);
    try {
      const walletAddress = await wallet.getPaymentAddress();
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

  const handleClaim = async () => {
    if (!wallet) {
      alert('Please connect your wallet first');
      return;
    }

    setIsClaiming(true);
    try {
      const walletAddress = await wallet.getPaymentAddress();
      const txHash = await claimStake(walletAddress);
      alert(`Funds released successfully! Transaction Hash: ${txHash}`);
    } catch (error) {
      console.error('Claim error:', error);
      alert('Failed to release stake. Ensure you have funds locked or the time-lock has expired.');
    } finally {
      setIsClaiming(false);
    }
  };

  const handleCustomise = async () => {
    if (!wallet) {
      alert('Please connect your wallet first');
      return;
    }

    setIsCustomising(true);
    try {
      const walletAddress = await wallet.getPaymentAddress();
      const txHash = await payCustomizationFee(themeLevel, walletAddress);
      alert(`Theme updated successfully! Transaction Hash: ${txHash}`);
      setThemeLevel((prev) => prev + 1);
    } catch (error) {
      console.error('Customisation error:', error);
      alert('Failed to update theme. Ensure you have enough PROD tokens.');
    } finally {
      setIsCustomising(false);
    }
  };

  // Dynamic styles based on theme level
  const getThemeStyles = () => {
    switch (themeLevel) {
      case 1: return 'bg-purple-50 border-purple-200 text-purple-900';
      case 2: return 'bg-indigo-50 border-indigo-200 text-indigo-900';
      case 3: return 'bg-pink-50 border-pink-200 text-pink-900';
      default: return 'bg-white border-gray-200 text-gray-900';
    }
  };

  return (
    <main className={`min-h-screen p-8 max-w-5xl mx-auto transition-colors duration-500 ${themeLevel > 0 ? 'bg-slate-50' : ''}`}>
      <header className="flex justify-between items-center mb-12 pb-6 border-b">
        <div className={themeLevel > 0 ? 'text-indigo-700' : 'text-gray-900'}>
          <h1 className="text-3xl font-bold">Productivity Dashboard</h1>
          <p className="text-gray-600">Manage your daily stakes and PROD tokens</p>
        </div>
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        {/* Daily Stake Section */}
        <section className="p-8 bg-white rounded-xl shadow-sm border border-gray-200">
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

        {/* Release Stake Section */}
        <section className="p-8 bg-white rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Release Daily Stake</h3>
          <p className="text-sm text-gray-600 mb-6">
            Retrieve your locked ADA. This will trigger a transaction to collect all available funds from the stake validator back to your wallet.
          </p>
          
          <div className="flex flex-col gap-4">
            <button 
              onClick={handleClaim}
              disabled={isClaiming}
              className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded-lg transition-colors disabled:bg-orange-300"
            >
              {isClaiming ? 'Releasing...' : 'Claim Locked Funds'}
            </button>
          </div>
        </section>

        {/* Customisation Section */}
        <section className={`p-8 rounded-xl shadow-sm border transition-all duration-500 ${getThemeStyles()}`}>
          <h3 className="text-xl font-bold mb-4">Customise Experience</h3>
          <p className="text-sm mb-6 opacity-80">
            Upgrade your dashboard theme. This requires a payment of 100 PROD tokens to the treasury and updates your on-chain state.
          </p>
          
          <div className="flex flex-col gap-4">
            <div className="text-sm font-medium mb-2">Current Theme Level: {themeLevel}</div>
            <button 
              onClick={handleCustomise}
              disabled={isCustomising}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg transition-colors disabled:bg-indigo-300"
            >
              {isCustomising ? 'Updating...' : 'Upgrade Theme'}
            </button>
          </div>
        </section>
      </div>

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
