'use client';

export function JobDetail() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b border-border px-6 md:px-8 py-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm text-muted-foreground mb-4">Jobs / Software Engineer Intern</p>
          <h1 className="text-4xl font-bold text-foreground mb-2">Software Engineer Intern</h1>
          <p className="text-muted-foreground">Paystack · Lagos · Internship · Posted 2 days ago</p>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 md:px-8 py-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* About the role */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">About the role</h2>
              <p className="text-foreground leading-relaxed mb-4">
                Join the payments backend team and ship features used by millions of African businesses. You&apos;ll work alongside senior engineers on Ruby / Go services, learn modern observability and contribute to real production code from week one.
              </p>
            </div>

            {/* What you'll do */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">What you&apos;ll do</h2>
              <ul className="space-y-3">
                {['Build and ship API endpoints', 'Pair with senior engineers daily', 'Write tests and clean documentation', 'Participate in on-call shadow rotations'].map((item, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="text-primary font-bold">●</span>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Requirements */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Requirements</h2>
              <ul className="space-y-3">
                {['300+ CS / SE / related', 'Comfortable with Git and one backend language', 'Available 30 hrs/week for 6 months'].map((item, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="text-primary font-bold">●</span>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Company Card */}
            <div className="bg-white border border-border rounded-lg p-6 mb-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-lg bg-primary flex items-center justify-center text-white text-2xl font-bold">
                  P
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Paystack</h3>
                  <p className="text-sm text-muted-foreground">paystack.com</p>
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="bg-white border border-border rounded-lg p-6 mb-6 space-y-4">
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase mb-1">Compensation</p>
                <p className="text-lg font-bold text-foreground">₦150,000/mo</p>
              </div>
              <div className="border-t border-border pt-4">
                <p className="text-xs font-semibold text-muted-foreground uppercase mb-1">Location</p>
                <p className="text-foreground">Lagos (Hybrid)</p>
              </div>
              <div className="border-t border-border pt-4">
                <p className="text-xs font-semibold text-muted-foreground uppercase mb-1">Duration</p>
                <p className="text-foreground">6 months</p>
              </div>
              <div className="border-t border-border pt-4">
                <p className="text-xs font-semibold text-muted-foreground uppercase mb-1">Start</p>
                <p className="text-foreground">Jan 2026</p>
              </div>
              <div className="border-t border-border pt-4">
                <p className="text-xs font-semibold text-muted-foreground uppercase mb-1">Deadline</p>
                <p className="text-foreground">Nov 30, 2025</p>
              </div>
            </div>

            {/* Buttons */}
            <div className="space-y-3">
              <button className="w-full px-6 py-3 bg-primary hover:bg-green-700 text-white rounded-lg font-semibold transition-colors">
                Apply via CampusLink
              </button>
              <button className="w-full px-6 py-3 border border-border text-foreground hover:bg-muted rounded-lg font-semibold transition-colors">
                Save for later
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
