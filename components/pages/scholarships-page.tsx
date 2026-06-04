'use client';

import { useState } from 'react';

const scholarships = [
  { name: 'MasterCard Foundation', level: 'Undergraduate', region: 'Africa-wide', amount: '₦25,000/yr', deadline: 'Mar 30', color: 'bg-green-600' },
  { name: 'Chevening Awards', level: 'Postgraduate', region: 'UK', amount: 'Full Tuition', deadline: 'Nov 02', color: 'bg-secondary' },
  { name: 'MTN Bright Future', level: 'STEM Undergrad', region: 'Nigeria', amount: '₦1.5M/yr', deadline: 'Apr 15', color: 'bg-amber-600' },
  { name: 'DAAD EPOS', level: 'Masters', region: 'Germany', amount: '€934/mo', deadline: 'Jun 30', color: 'bg-secondary' },
];

const filters = ['Level', 'Country', 'Field', 'Deadline'];

export function ScholarshipsPage() {
  return (
    <div className="p-6 md:p-8 max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">Scholarships</h1>
        <p className="text-muted-foreground">320+ verified opportunities for African students, updated weekly.</p>
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
        {filters.map((filter) => (
          <button
            key={filter}
            className="px-4 py-2 bg-muted hover:bg-muted/80 text-foreground rounded-lg text-sm font-medium transition-colors whitespace-nowrap"
          >
            {filter} ▼
          </button>
        ))}
      </div>

      {/* Scholarships Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {scholarships.map((scholarship, idx) => (
          <div key={idx} className="bg-white border border-border rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4 mb-4">
              <div className={`${scholarship.color} w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-lg`}>
                ★
              </div>
              <div>
                <h3 className="font-bold text-foreground">{scholarship.name}</h3>
                <p className="text-xs text-muted-foreground">{scholarship.level} · {scholarship.region}</p>
              </div>
            </div>
            <div className="mb-4">
              <p className="text-lg font-bold text-primary mb-2">{scholarship.amount}</p>
              <p className="text-xs text-muted-foreground">Deadline {scholarship.deadline}</p>
            </div>
            <button className="w-full px-4 py-2 bg-primary hover:bg-green-700 text-white rounded-lg font-semibold transition-colors text-sm">
              Apply now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
