'use client';

import Link from 'next/link';
import { Search, BookOpen, HelpCircle, Store, Award, Briefcase, Users } from 'lucide-react';
import { Footer } from '@/components/footer';

const featureCards = [
  {
    icon: BookOpen,
    label: 'Resources',
    path: '/resources',
    letter: 'B',
    color: 'bg-green-600',
  },
  {
    icon: HelpCircle,
    label: 'Past Questions',
    path: '/past-questions',
    letter: 'Q',
    color: 'bg-teal-600',
  },
  {
    icon: Store,
    label: 'Marketplace',
    path: '/marketplace',
    letter: 'M',
    color: 'bg-green-600',
  },
  {
    icon: Users,
    label: 'Study Groups',
    path: '/study-groups',
    letter: 'G',
    color: 'bg-green-600',
  },
  {
    icon: Award,
    label: 'Scholarships',
    path: '/scholarships',
    letter: 'S',
    color: 'bg-amber-600',
  },
  {
    icon: Briefcase,
    label: 'Jobs',
    path: '/jobs',
    letter: 'J',
    color: 'bg-green-600',
  },
];

export function NewHomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <div
        className="relative h-screen md:h-[500px] bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://ik.imagekit.io/7ycjzz1lf/onboarding-hero.jpg)',
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative h-full flex flex-col justify-center px-6 md:px-8 lg:px-16 max-w-6xl">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            Everything you need, in one place.
          </h1>
          <p className="text-white/90 text-base md:text-lg mb-8 max-w-2xl">
            Notes, past papers, scholarships, jobs and a safe marketplace — built for African students.
          </p>

          {/* Search Bar */}
          <div className="flex gap-2 max-w-xl">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search course, scholarship, or item..."
                className="w-full pl-10 pr-4 py-3 bg-white/95 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <button className="px-6 py-3 bg-primary hover:bg-green-700 text-white font-semibold rounded-lg transition-colors">
              Search
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-8 text-white text-sm md:text-base font-medium">
            <div>
              <div className="text-2xl md:text-3xl font-bold">25k+</div>
              <div className="text-white/80">Uploads/wk</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold">1.2k</div>
              <div className="text-white/80">Scholarships</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold">320</div>
              <div className="text-white/80">Job postings</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold">180</div>
              <div className="text-white/80">Study circles</div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="flex-1 px-6 md:px-8 lg:px-16 py-12 max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {featureCards.map((card) => (
            <Link
              key={card.path}
              href={card.path}
              className="group bg-white border border-border rounded-lg p-4 md:p-6 hover:shadow-md hover:border-primary transition-all"
            >
              <div className={`${card.color} w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-lg mb-3 group-hover:scale-110 transition-transform`}>
                {card.letter}
              </div>
              <h3 className="font-semibold text-foreground text-sm md:text-base">{card.label}</h3>
              <p className="text-muted-foreground text-xs md:text-sm">Explore →</p>
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
