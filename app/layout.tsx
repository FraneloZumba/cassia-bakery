import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Geist } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const cormorant = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-cormorant', style: ['normal', 'italic'] })

export const metadata: Metadata = {
  title: 'Cassia Bakery · Panadería artesanal en Cuenca',
  description: 'Masa madre, café y repostería artesanal hecha para disfrutar sin prisa en Cuenca, Ecuador.',
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#FAF7F0', userScalable: true }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es" className={`${geist.variable} ${cormorant.variable}`}><body className="font-sans antialiased">{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
