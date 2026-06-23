import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { MeshProvider } from '@meshsdk/react'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Cardano Daily Productivity',
  description: 'Track your productivity and stake tokens on Cardano',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <MeshProvider>
          {children}
        </MeshProvider>
      </body>
    </html>
  )
}
