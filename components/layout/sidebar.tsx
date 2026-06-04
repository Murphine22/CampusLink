'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, HelpCircle, Users, Briefcase, Award, ShoppingCart, BarChart3, LogOut } from 'lucide-react';

const navigationItems = [
  {
    label: 'Explore',
    items: [
      { label: 'Home', href: '/', icon: Home },
      { label: 'Resources', href: '/resources', icon: BookOpen },
      { label: 'Past Questions', href: '/past-questions', icon: HelpCircle },
      { label: 'Study Groups', href: '/study-groups', icon: Users },
      { label: 'Aspirants', href: '/aspirants-qa', icon: Briefcase },
    ],
  },
  {
    label: 'Opportunities',
    items: [
      { label: 'Marketplace', href: '/marketplace', icon: ShoppingCart },
      { label: 'Scholarships', href: '/scholarships', icon: Award },
      { label: 'Jobs', href: '/jobs', icon: Briefcase },
    ],
  },
  {
    label: 'Account',
    items: [
      { label: 'Dashboard', href: '/dashboard', icon: BarChart3 },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  return (
    <div className="fixed left-0 top-0 h-screen w-64 border-r border-border bg-background p-6 overflow-y-auto">
      {/* Logo */}
      <Link href="/" className="mb-8 flex items-center gap-2">
        <img 
          src="https://ik.imagekit.io/7ycjzz1lf/campusLink%20logoo.jpg" 
          alt="CampusLink Logo"
          className="h-10 w-10 rounded-lg"
        />
        <span className="font-bold text-lg">CampusLink</span>
      </Link>

      {/* Navigation */}
      <nav className="space-y-8">
        {navigationItems.map((section) => (
          <div key={section.label}>
            <p className="mb-4 text-xs font-semibold uppercase text-muted-foreground">{section.label}</p>
            <div className="space-y-2">
              {section.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-primary/10 text-primary'
                        : 'text-foreground hover:bg-secondary'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Get Started Button */}
      <div className="absolute bottom-6 left-6 right-6">
        <Link href="/get-started" className="block w-full rounded-lg bg-primary py-3 font-semibold text-primary-foreground hover:bg-primary/90 transition-colors text-center">
          Get Started
        </Link>
      </div>
    </div>
  );
}
