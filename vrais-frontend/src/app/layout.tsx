import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { JetBrains_Mono } from 'next/font/google';
import { Toaster } from 'sonner';
import './globals.css';

// Holy Trinity Font Stack

// 1. Clash Display - Headlines (from Fontshare)
const clashDisplay = localFont({
  src: [
    {
      path: '../fonts/ClashDisplay-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../fonts/ClashDisplay-Semibold.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../fonts/ClashDisplay-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-clash',
  display: 'swap',
});

// 2. Satoshi - Body & UI (from Fontshare)
const satoshi = localFont({
  src: [
    {
      path: '../fonts/Satoshi-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/Satoshi-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../fonts/Satoshi-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-satoshi',
  display: 'swap',
});

// 3. JetBrains Mono - Accents & Metadata (from Google Fonts)
const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
});

export const metadata: Metadata = {
  title: 'VRAIS | Humanity Guardian',
  description:
    'The new standard for digital authenticity. We verify the process, not just the pixels.',
  keywords: ['digital art', 'verification', 'authenticity', 'AI detection', 'human art', 'C2PA'],
  openGraph: {
    title: 'VRAIS | Certified Soul. No Prompt Required.',
    description: 'Protecting the soul of creativity in the age of artificial intelligence.',
    type: 'website',
    siteName: 'VRAIS',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${clashDisplay.variable} ${satoshi.variable} ${jetbrainsMono.variable} font-sans antialiased`}
        style={{ 
          backgroundColor: '#FDFBFF',
          color: '#1E1B4B' 
        }}
      >
        {children}
        <Toaster
          richColors
          position="top-center"
          toastOptions={{
            style: {
              background: 'rgba(255, 255, 255, 0.95)',
              border: '1px solid rgba(216, 180, 254, 0.3)',
              backdropFilter: 'blur(10px)',
              fontFamily: 'var(--font-satoshi)',
              color: '#1E1B4B',
            },
          }}
        />
      </body>
    </html>
  );
}
