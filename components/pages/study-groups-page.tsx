'use client';

import Link from 'next/link';

const groups = [
  { name: 'DSA Mastery', code: 'CSC301', members: 18, meetingTime: 'Mon - 7pm', color: 'bg-green-600', href: '/study-groups/dsa-mastery' },
  { name: 'Calculus Crew', code: 'MTH202', members: 22, meetingTime: 'Tue - 6pm', color: 'bg-secondary', href: '/study-groups/calculus-crew' },
  { name: 'Econ Lab', code: 'ECN204', members: 12, meetingTime: 'Wed - 5pm', color: 'bg-amber-600', href: '/study-groups/econ-lab' },
  { name: 'OS Internals', code: 'CSC315', members: 9, meetingTime: 'Thu - 7pm', color: 'bg-green-600', href: '/study-groups/os-internals' },
  { name: 'Thermo Hub', code: 'MEE210', members: 14, meetingTime: 'Fri - 4pm', color: 'bg-secondary', href: '/study-groups/thermo-hub' },
  { name: 'SE Sprint', code: 'CSC401', members: 20, meetingTime: 'Sat - 10am', color: 'bg-green-600', href: '/study-groups/se-sprint' },
];

export function StudyGroupsPage() {
  return (
    <div className="p-6 md:p-8 max-w-7xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">Study Groups</h1>
        <p className="text-muted-foreground">Course-based circles. Meet weekly, swap notes, prep together.</p>
      </div>

      {/* CTA Banner */}
      <div className="bg-gradient-to-r from-primary to-secondary rounded-lg p-6 md:p-8 mb-8 text-white">
        <h2 className="text-2xl font-bold mb-2">Build your circle.</h2>
        <p className="text-white/90">Find groups in your course or start one in 30 seconds.</p>
        <button className="mt-4 px-6 py-2 bg-white text-primary hover:bg-white/90 rounded-lg font-semibold transition-colors">
          + Create Group
        </button>
      </div>

      {/* Groups Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map((group, idx) => (
          <div key={idx} className="bg-white border border-border rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className={`${group.color} w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-lg`}>
                {group.name.charAt(0)}
              </div>
            </div>
            <h3 className="font-bold text-foreground mb-1">{group.name}</h3>
            <p className="text-sm text-muted-foreground mb-4">{group.code}</p>
            <div className="space-y-2 text-sm text-muted-foreground mb-4">
              <p>■ {group.members}/30 members</p>
              <p>■ {group.meetingTime}</p>
            </div>
            <Link
              href={group.href}
              className="block w-full px-4 py-2 bg-primary hover:bg-green-700 text-white rounded-lg font-semibold transition-colors text-sm text-center"
            >
              Join Group
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
