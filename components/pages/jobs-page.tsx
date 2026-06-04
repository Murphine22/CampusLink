'use client';

import Link from 'next/link';

const jobs = [
  { title: 'Software Engineer Intern', company: 'Paystack', location: 'Lagos', type: 'Internship', salary: '150k/mo', href: '/jobs/software-engineer-intern' },
  { title: 'Data Analyst', company: 'Flutterwave', location: 'Remote', type: 'Full-time', salary: '450k/mo', href: '/jobs/data-analyst' },
  { title: 'Marketing Associate', company: 'MTN', location: 'Abuja', type: 'Full-time', salary: '380k/mo', href: '/jobs/marketing-associate' },
  { title: 'Frontend Engineer', company: 'Andela', location: 'Remote', type: 'Contract', salary: '$2.5k/mo', href: '/jobs/frontend-engineer' },
  { title: 'Product Design Intern', company: 'Kudi', location: 'Lagos', type: 'Internship', salary: '180k/mo', href: '/jobs/product-design-intern' },
];

export function JobsPage() {
  return (
    <div className="p-6 md:p-8 max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">Jobs & Internships</h1>
        <p className="text-muted-foreground">Real openings from companies hiring African students right now.</p>
      </div>

      {/* Jobs List */}
      <div className="space-y-4">
        {jobs.map((job, idx) => (
          <div key={idx} className="bg-white border border-border rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-foreground mb-1">{job.title}</h3>
                <p className="text-sm text-muted-foreground">{job.company} · {job.location}</p>
              </div>
              <Link
                href={job.href}
                className="px-6 py-2 bg-primary hover:bg-green-700 text-white rounded-lg font-semibold transition-colors whitespace-nowrap inline-block"
              >
                Apply
              </Link>
            </div>
            <div className="flex flex-wrap gap-3 text-sm">
              <span className="px-3 py-1 bg-green-100 text-primary rounded-full font-medium">{job.type}</span>
              <span className="px-3 py-1 bg-muted text-foreground rounded-full font-medium">{job.salary}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
