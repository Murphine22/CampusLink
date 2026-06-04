import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface ScholarshipCardProps {
  title: string;
  provider: string;
  amount: string;
  level: string;
  type: string;
  field: string;
  deadline: string;
}

export function ScholarshipCard({
  title,
  provider,
  amount,
  level,
  type,
  field,
  deadline,
}: ScholarshipCardProps) {
  return (
    <div className="rounded-lg border border-border bg-card p-6 hover:shadow-md transition-shadow">
      <div className="mb-4 flex items-center justify-between">
        <Badge className="bg-amber-100 text-amber-800 border-0">
          {type}
        </Badge>
        <span className="text-sm text-muted-foreground">📅 {deadline}</span>
      </div>
      
      <h3 className="mb-1 font-semibold text-foreground text-lg">{title}</h3>
      <p className="mb-4 text-sm text-muted-foreground">Provided by {provider}</p>
      
      <div className="mb-6 grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs font-semibold text-muted-foreground uppercase">Amount</p>
          <p className="font-semibold text-foreground">{amount}</p>
        </div>
        <div>
          <p className="text-xs font-semibold text-muted-foreground uppercase">Level</p>
          <p className="font-semibold text-foreground">{level}</p>
        </div>
      </div>
      
      <div className="mb-6">
        <p className="text-xs font-semibold text-muted-foreground uppercase">Field</p>
        <p className="font-semibold text-foreground">{field}</p>
      </div>
      
      <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg">
        Apply now
      </Button>
    </div>
  );
}
