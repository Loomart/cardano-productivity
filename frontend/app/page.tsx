'use client';

import React from 'react';
import WalletConnection from '../components/WalletConnection';

export default function Dashboard() {
  return (
    <main className="min-h-screen p-8 max-w-5xl mx-auto">
      <header className="flex justify-between items-center mb-12 pb-6 border-b">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Productivity Dashboard</h1>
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
