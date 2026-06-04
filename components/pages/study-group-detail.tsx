'use client';

import { useState } from 'react';

const sessions = [
  { title: 'Tree traversals workshop', date: 'Mon Oct 14', time: '7pm', location: 'Zoom' },
  { title: 'Graph algorithms deep dive', date: 'Mon Oct 21', time: '7pm', location: 'Library Rm 3' },
  { title: 'Mock exam - timed', date: 'Mon Oct 28', time: '7pm', location: 'Zoom' },
];

const members = [
  { initials: 'AO', name: 'Ada O.' },
  { initials: 'TA', name: 'Tunde A.' },
  { initials: 'BO', name: 'Bisi O.' },
  { initials: 'FK', name: 'Femi K.' },
  { initials: 'ZM', name: 'Zainab M.' },
  { initials: 'CE', name: 'Chuka E.' },
];

export function StudyGroupDetail() {
  const [isJoined, setIsJoined] = useState(true);

  return (
    <div className="min-h-screen bg-background">
      {/* Banner */}
      <div className="relative h-48 bg-gradient-to-r from-green-600 to-black">
        <div className="absolute inset-0 opacity-20"></div>
        <div className="relative h-full flex flex-col justify-center px-6 md:px-8">
          <h1 className="text-4xl font-bold text-white mb-2">DSA Mastery</h1>
          <p className="text-white/90">CSC301 · 18 of 25 members · Meets Mondays 7pm</p>
        </div>

        {/* Leave Group Button */}
        <div className="absolute top-6 right-6">
          <button
            onClick={() => setIsJoined(!isJoined)}
            className="px-6 py-2 bg-white text-foreground hover:bg-white/90 rounded-full font-semibold transition-colors text-sm"
          >
            {isJoined ? 'Leave Group' : 'Join Group'}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 md:px-8 py-8 max-w-6xl mx-auto">
        {/* Subheading */}
        <div className="mb-8">
          <p className="text-muted-foreground">Trees, Graphs & Beyond</p>
          <p className="text-foreground text-sm">A focused circle prepping for the CSC301 final.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upcoming Sessions */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-foreground mb-6">Upcoming sessions</h2>
            <div className="space-y-4">
              {sessions.map((session, idx) => (
                <div key={idx} className="border-l-4 border-primary pl-4 py-4">
                  <h3 className="font-bold text-foreground mb-2">{session.title}</h3>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>{session.date} · {session.time}</p>
                    <p>{session.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Members */}
          <div>
            <h2 className="text-xl font-bold text-foreground mb-6">Members ({members.length})</h2>
            <div className="space-y-3">
              {members.map((member, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                    {member.initials}
                  </div>
                  <span className="text-foreground text-sm">{member.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
