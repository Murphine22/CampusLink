'use client';

import { useState } from 'react';
import { Bell, Menu, X } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';

interface TopHeaderProps {
  breadcrumb?: string;
  onMobileMenuToggle?: () => void;
  isMobileMenuOpen?: boolean;
}

export function TopHeader({ breadcrumb, onMobileMenuToggle, isMobileMenuOpen }: TopHeaderProps) {
  const { user, logout } = useAuth();
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleLogout = () => {
    logout();
    setShowProfileMenu(false);
    // Redirect to home
    window.location.href = '/';
  };

  return (
    <header className="fixed top-0 left-0 md:left-56 right-0 bg-white border-b border-border h-16 z-20">
      <div className="h-full px-4 md:px-6 flex items-center justify-between gap-4">
        {/* Mobile Menu Toggle & Breadcrumb */}
        <div className="flex items-center gap-3 flex-1">
          <button
            onClick={onMobileMenuToggle}
            className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="text-sm text-muted-foreground truncate">
            {breadcrumb}
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          <button className="p-2 hover:bg-muted rounded-lg transition-colors relative">
            <Bell className="w-5 h-5 text-foreground" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* Profile Button with Dropdown */}
          <div className="relative z-50">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold hover:bg-green-700 transition-colors"
            >
              {user?.initials || 'U'}
            </button>

            {/* Dropdown Menu */}
            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-border rounded-lg shadow-xl z-[9999]">
                <div className="p-4 border-b border-border">
                  <p className="text-sm font-medium text-foreground">{user?.name || 'Guest'}</p>
                  <p className="text-xs text-muted-foreground">Logged in</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-3 text-sm text-foreground hover:bg-muted transition-colors"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
