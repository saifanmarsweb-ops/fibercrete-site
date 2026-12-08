import type { Metadata } from 'next';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import ScrollAnimations from '@/components/ScrollAnimations';
import './globals.css';

export const metadata: Metadata = {
  title: 'Fibercrete',
  description: 'Premium concrete fiber solutions',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <ScrollAnimations />
      </body>
    </html>
  );
}