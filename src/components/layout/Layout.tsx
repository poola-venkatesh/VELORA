import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { CartDrawer } from '@/components/store/CartDrawer';
import { SearchModal } from '@/components/store/SearchModal';
import { Notifications } from '@/components/common/Notifications';

interface LayoutProps {
  children: React.ReactNode;
  hideChrome?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ children, hideChrome = false }) => {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAF8] text-[#171717]">
      {!hideChrome && <Navbar />}
      <main className="flex-1 animate-fade-in">{children}</main>
      {!hideChrome && <Footer />}
      <CartDrawer />
      <SearchModal />
      <Notifications />
    </div>
  );
};
