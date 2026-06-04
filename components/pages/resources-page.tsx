'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ResourceCard } from '@/components/cards/resource-card';

const resources = [
  { courseCode: 'CSC301', title: 'Data Structures - Trees & Graphs', author: 'Tunde A.', views: 142, downloads: 312 },
  { courseCode: 'ECN204', title: 'Microeconomics - Elasticity', author: 'Bisi O.', views: 98, downloads: 221 },
  { courseCode: 'MTH202', title: 'Linear Algebra Cheat Sheet', author: 'Femi K.', views: 211, downloads: 540 },
  { courseCode: 'CSC315', title: 'Operating Systems - Memory', author: 'Ada O.', views: 76, downloads: 180 },
  { courseCode: 'MEE210', title: 'Thermodynamics Notes', author: 'Chuka E.', views: 64, downloads: 150 },
  { courseCode: 'CSC401', title: 'Software Engineering', author: 'Zainab M.', views: 132, downloads: 290 },
];

const courseFilters = ['All Courses', 'CSC', 'MTH', 'ECN', 'ENG'];

export function ResourcesPage() {
  const [selectedFilter, setSelectedFilter] = useState('All Courses');
  const [sortBy, setSortBy] = useState('Trending');

  return (
    <div className="p-6 md:p-8 max-w-7xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">Study Resources</h1>
        <p className="text-muted-foreground">Notes, slides, and study guides shared by top students.</p>
      </div>

      {/* Filters and Sort */}
      <div className="flex flex-col md:flex-row gap-4 mb-8 justify-between items-start md:items-center">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {courseFilters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                selectedFilter === filter
                  ? 'bg-primary text-white'
                  : 'bg-muted text-foreground hover:bg-muted/80'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="flex gap-4">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 bg-muted rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option>Trending</option>
            <option>Most Downloaded</option>
            <option>Newest</option>
          </select>

          <Link
            href="/resources/upload"
            className="px-4 py-2 bg-primary hover:bg-green-700 text-white rounded-lg text-sm font-semibold transition-colors"
          >
            + Upload
          </Link>
        </div>
      </div>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resources.map((resource, idx) => (
          <ResourceCard key={idx} {...resource} />
        ))}
      </div>
    </div>
  );
}
