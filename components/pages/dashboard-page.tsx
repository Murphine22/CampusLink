'use client';

export function DashboardPage() {
  const stats = [
    { label: 'Resources Saved', value: '42', subtext: '+12% this wk', icon: '📄' },
    { label: 'Past Papers', value: '118', subtext: '+8 new', icon: '📋' },
    { label: 'Group Sessions', value: '6', subtext: '2 upcoming', icon: '👥' },
    { label: 'Marketplace', value: '₦12,400', subtext: 'Escrow held', icon: '💰' },
  ];

  const activity = [
    { action: 'Uploaded', item: 'CSC301 Notes', time: '2h' },
    { action: 'Joined', item: 'DSA Study Group', time: '5h' },
    { action: 'Earned', item: '₦2000 (sale)', time: '1d' },
    { action: 'Applied', item: 'MTN Internship', time: '2d' },
  ];

  return (
    <div className="p-6 md:p-8 max-w-7xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-1">Welcome back, Ada.</h1>
        <p className="text-muted-foreground">Your weekly study pulse, uploads, and earnings at a glance.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white border border-border rounded-lg p-6">
            <div className="text-3xl mb-2">{stat.icon}</div>
            <p className="text-muted-foreground text-sm">{stat.label}</p>
            <p className="text-3xl font-bold text-foreground">{stat.value}</p>
            <p className="text-xs text-primary mt-2">{stat.subtext}</p>
          </div>
        ))}
      </div>

      {/* Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Weekly Activity */}
        <div className="bg-white border border-border rounded-lg p-6">
          <h2 className="text-lg font-bold text-foreground mb-4">Weekly activity</h2>
          <div className="h-32 bg-muted rounded-lg flex items-end justify-around px-4 gap-2">
            {[15, 25, 12, 30, 18, 28, 20].map((height, idx) => (
              <div
                key={idx}
                className="flex-1 bg-primary rounded-t-md"
                style={{ height: `${height}%` }}
              ></div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-4">Uploads, downloads, group joins</p>
        </div>

        {/* Recent Activity */}
        <div className="bg-white border border-border rounded-lg p-6">
          <h2 className="text-lg font-bold text-foreground mb-4">Activity</h2>
          <div className="space-y-4">
            {activity.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center pb-4 border-b border-border last:border-0">
                <div>
                  <p className="text-sm font-medium text-foreground">{item.action}</p>
                  <p className="text-xs text-muted-foreground">{item.item}</p>
                </div>
                <span className="text-xs text-muted-foreground">{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
