'use client';

import React, { useEffect, useState } from 'react';
import WalletConnection from './components/WalletConnection';
import { useWallet } from '@meshsdk/react';
import { getSafeAddress } from './lib/utils';

export default function Dashboard() {
  const { wallet } = useWallet();
  const [address, setAddress] = useState<string | null>(null);

  useEffect(() => {
    // Esta es la línea que causaba tu error. Ahora usamos la versión segura.
    const sync = async () => {
      const addr = await getSafeAddress(wallet);
      setAddress(addr);
    };
    sync();
  }, [wallet]);

  return (
    <main className="min-h-screen p-8 bg-gray-50 dark:bg-black text-black dark:text-white">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="flex justify-between items-center border-b pb-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Cardano Productivity</h1>
            <p className="text-gray-500 text-sm">Gestión de tareas on-chain</p>
          </div>
          <WalletConnection />
        </header>

        <section className="grid gap-6 md:grid-grid-cols-2">
          <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800">
            <h2 className="text-lg font-semibold mb-2">Estado de la Billetera</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {address ? `Conectado a: ${address.substring(0, 10)}...` : 'Sin billetera conectada'}
            </p>
          </div>

          <div className="p-6 bg-white dark:bg-gray-90tes rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800">
            <h2 className="text-lg font-semibold mb-2">Misión del Día</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              ¡Completa tus tareas para ganar tokens PROD!
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
