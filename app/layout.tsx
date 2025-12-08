import type { Metadata } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-display',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-geist-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Slady — Sock Blockers | Блокаторы для следков',
  description: 'Create perfect blockers for drying knitted socks. Free 3D model generator. | Создайте идеальные блокаторы для сушки вязаных носков.',
  keywords: ['blockers', 'knitting', 'socks', '3D printing', 'блокаторы', 'вязание', 'следки', 'носки', '3D-печать'],
  openGraph: {
    title: 'Slady — Sock Blockers',
    description: 'Free 3D model generator for sock blockers',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
