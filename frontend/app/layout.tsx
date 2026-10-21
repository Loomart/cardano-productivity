import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import MeshProviderWrapper from './components/providers/MeshProviderWrapper';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Cardano Productivity',
  description: 'Daily productivity tracker on blockchain',
};

export default function RootLayout({
  children,
  }: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <MeshProviderWrapper>
          {children}
        </MeshProviderWrapper>
      </body>
    </html>
  );
}
