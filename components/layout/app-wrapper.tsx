'use client';

import { ReactNode, useState } from 'react';
import { NewSidebar } from './new-sidebar';
import { TopHeader } from './top-header';
import { Footer } from '@/components/footer';

interface AppWrapperProps {
  children: ReactNode;
  breadcrumb?: string;
}

export function AppWrapper({ children, breadcrumb }: AppWrapperProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <NewSidebar isOpen={isMobileMenuOpen} onClose={closeMobileMenu} />
      <TopHeader 
        breadcrumb={breadcrumb} 
        onMobileMenuToggle={toggleMobileMenu}
        isMobileMenuOpen={isMobileMenuOpen}
      />
      <main className="flex-1 ml-0 md:ml-56 mt-16">
        {children}
      </main>
      <Footer />
    </div>
  );
}
