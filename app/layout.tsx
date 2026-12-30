import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { ScrollSetup } from '@/components/motion/ScrollSetup';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { BackToTop } from '@/components/ui/BackToTop';
import { WhatsAppChat } from '@/components/ui/WhatsAppChat';
import './globals.css';

const cormorant = localFont({
  src: [
    { path: './fonts/cormorant-garamond-latin-wght-normal.woff2', style: 'normal', weight: '300 700' },
    { path: './fonts/cormorant-garamond-latin-wght-italic.woff2', style: 'italic', weight: '300 700' },
  ],
  variable: '--font-cormorant',
});
const inter = localFont({ src: './fonts/inter-latin-wght-normal.woff2', weight: '100 900', variable: '--font-inter' });
const manrope = localFont({ src: './fonts/manrope-latin-wght-normal.woff2', weight: '200 800', variable: '--font-manrope' });

export const metadata: Metadata = { title: 'Irévois' };
export const viewport: Viewport = { themeColor: '#ffffff' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable} ${manrope.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <BackToTop />
        <WhatsAppChat />
        <ScrollSetup />
        <SmoothScroll />
      </body>
    </html>
  );
}
