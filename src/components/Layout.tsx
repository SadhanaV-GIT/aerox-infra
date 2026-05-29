import { ReactNode } from 'react';
import Footer from './Footer';
import Navbar from './Navbar';
import WhatsAppButton from './WhatsAppButton';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="relative overflow-hidden">
      <Navbar />
      <main className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 pb-24 pt-28">{children}</main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
