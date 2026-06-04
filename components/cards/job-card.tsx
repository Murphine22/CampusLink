import { MapPin, Clock, Badge } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface JobCardProps {
  title: string;
  company: string;
  location: string;
  type: string;
  remote: boolean;
  posted: string;
}

export function JobCard({ title, company, location, type, remote, posted }: JobCardProps) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-border bg-card p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4 flex-1">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 font-bold">
          {company.charAt(0)}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground">{company}</p>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              {location}
            </div>
            {remote && (
              <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 border-0">
                Remote
              </Badge>
            )}
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {type}
            </div>
            <span>Closes {posted}</span>
          </div>
        </div>
      </div>
      <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg">
        Apply
      </Button>
    </div>
  );
}
