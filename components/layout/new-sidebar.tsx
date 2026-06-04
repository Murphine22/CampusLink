'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, HelpCircle, Users, Store, Award, Briefcase, BarChart3, X } from 'lucide-react';

const navigationItems = [
  {
    section: 'EXPLORE',
    items: [
      { label: 'Home', href: '/', icon: Home },
      { label: 'Resources', href: '/resources', icon: BookOpen },
      { label: 'Past Questions', href: '/past-questions', icon: HelpCircle },
      { label: 'Study Groups', href: '/study-groups', icon: Users },
      { label: 'Aspirants', href: '/aspirants', icon: HelpCircle },
    ],
  },
  {
    section: 'OPPORTUNITIES',
    items: [
      { label: 'Marketplace', href: '/marketplace', icon: Store },
      { label: 'Scholarships', href: '/scholarships', icon: Award },
      { label: 'Jobs', href: '/jobs', icon: Briefcase },
    ],
  },
  {
    section: 'ACCOUNT',
    items: [
      { label: 'Dashboard', href: '/dashboard', icon: BarChart3 },
      { label: 'Get Started', href: '/signup', icon: BarChart3 },
    ],
  },
];

interface NewSidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function NewSidebar({ isOpen = true, onClose }: NewSidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      
      {/* Sidebar */}
      <aside className={`
        fixed left-0 top-0 h-screen bg-white border-r border-border overflow-y-auto z-40 transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 md:w-56 w-64
      `}>
        {/* Logo */}
        <div className="sticky top-0 bg-white border-b border-border p-4 z-10 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3" onClick={onClose}>
            <img
              src="https://ik.imagekit.io/7ycjzz1lf/campusLink%20logoo.jpg"
              alt="CampusLink"
              className="w-10 h-10 rounded"
            />
            <div>
              <h1 className="font-bold text-sm text-foreground">CampusLink</h1>
              <p className="text-xs text-muted-foreground">Student platform</p>
            </div>
          </Link>
          <button
            onClick={onClose}
            className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 pb-20">
          {navigationItems.map((section) => (
            <div key={section.section} className="mb-8">
              <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                {section.section}
              </h2>
              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                  const isGetStarted = item.label === 'Get Started';
                  
                  if (isGetStarted) {
                    return (
                      <div key={item.href} className="flex justify-center px-1">
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-primary text-white hover:bg-green-700 transition-colors w-32 justify-center"
                        >
                          {item.label}
                        </Link>
                      </div>
                    );
                  }
                  
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors w-full ${
                        isActive
                          ? 'bg-green-100 text-primary font-medium'
                          : 'text-foreground hover:bg-muted'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}
