import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import BackToTopButton from '@/components/BackToTopButton';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import ScrollAnimations from '@/components/ScrollAnimations';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
});

export const metadata: Metadata = {
  title: 'Fibercrete',
  description: 'Premium concrete fiber solutions',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={outfit.variable}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <BackToTopButton />
        <ScrollAnimations />
      </body>
    </html>
  );
}