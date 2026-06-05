import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Footer } from '@/components/footer';

export function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <div 
        className="relative overflow-hidden bg-cover bg-center px-6 py-20"
        style={{
          backgroundImage: 'url(https://ik.imagekit.io/7ycjzz1lf/onboarding-hero.jpg)',
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center justify-center rounded-full bg-white/20 px-4 py-2">
            <span className="text-sm font-semibold text-white">Welcome back to CampusLink</span>
          </div>
          
          <h1 className="mb-4 text-5xl font-bold tracking-tight text-white md:text-6xl">
            Everything for African University Students
          </h1>
          
          <p className="mb-8 text-lg text-white/90 md:text-xl">
            Resources, scholarships, jobs, and a trusted marketplace — all in one place.
          </p>
          
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link href="/resources">
              <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg">
                Explore Resources
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/marketplace">
              <Button size="lg" variant="outline" className="w-full rounded-lg">
                Visit Marketplace
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="flex-1 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-8 text-2xl font-bold text-foreground">Explore Opportunities</h2>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Link href="/jobs" className="group">
              <div className="rounded-lg border border-border bg-card p-6 hover:shadow-md transition-shadow hover:border-primary">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary text-xl">
                  💼
                </div>
                <h3 className="mb-2 font-semibold text-foreground">Jobs & Internships</h3>
                <p className="text-sm text-muted-foreground">Real opportunities from companies that hire students.</p>
              </div>
            </Link>
            
            <Link href="/scholarships" className="group">
              <div className="rounded-lg border border-border bg-card p-6 hover:shadow-md transition-shadow hover:border-primary">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary text-xl">
                  🎓
                </div>
                <h3 className="mb-2 font-semibold text-foreground">Scholarships</h3>
                <p className="text-sm text-muted-foreground">Verified scholarships for African students.</p>
              </div>
            </Link>
            
            <Link href="/marketplace" className="group">
              <div className="rounded-lg border border-border bg-card p-6 hover:shadow-md transition-shadow hover:border-primary">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary text-xl">
                  🛍️
                </div>
                <h3 className="mb-2 font-semibold text-foreground">Marketplace</h3>
                <p className="text-sm text-muted-foreground">Buy and sell with verified students safely.</p>
              </div>
            </Link>
            
            <Link href="/past-questions" className="group">
              <div className="rounded-lg border border-border bg-card p-6 hover:shadow-md transition-shadow hover:border-primary">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary text-xl">
                  📚
                </div>
                <h3 className="mb-2 font-semibold text-foreground">Past Questions</h3>
                <p className="text-sm text-muted-foreground">Searchable archive of exam papers by course.</p>
              </div>
            </Link>
            
            <Link href="/study-groups" className="group">
              <div className="rounded-lg border border-border bg-card p-6 hover:shadow-md transition-shadow hover:border-primary">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary text-xl">
                  👥
                </div>
                <h3 className="mb-2 font-semibold text-foreground">Study Groups</h3>
                <p className="text-sm text-muted-foreground">Join course-based study groups with peers.</p>
              </div>
            </Link>
            
            <Link href="/aspirants-qa" className="group">
              <div className="rounded-lg border border-border bg-card p-6 hover:shadow-md transition-shadow hover:border-primary">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary text-xl">
                  ❓
                </div>
                <h3 className="mb-2 font-semibold text-foreground">Aspirants Q&A</h3>
                <p className="text-sm text-muted-foreground">Get real advice from students and alumni.</p>
              </div>
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
