'use client';

import { ReactNode, useState } from 'react';
import { NewSidebar } from './new-sidebar';
import { TopHeader } from './top-header';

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
    <div className="min-h-screen bg-background">
      <NewSidebar isOpen={isMobileMenuOpen} onClose={closeMobileMenu} />
      <TopHeader 
        breadcrumb={breadcrumb} 
        onMobileMenuToggle={toggleMobileMenu}
        isMobileMenuOpen={isMobileMenuOpen}
      />
      <main className="ml-0 md:ml-56 mt-16 min-h-screen">
        {children}
      </main>
    </div>
  );
}
