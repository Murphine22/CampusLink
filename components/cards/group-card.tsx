import { Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface GroupCardProps {
  name: string;
  course: string;
  university: string;
  subject: string;
  members: number;
  description: string;
}

export function GroupCard({
  name,
  course,
  university,
  subject,
  members,
  description,
}: GroupCardProps) {
  return (
    <div className="rounded-lg border border-border bg-card p-6 hover:shadow-md transition-shadow">
      <div className="mb-4 flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Users className="h-6 w-6" />
        </div>
        <Badge variant="secondary">{course}</Badge>
      </div>
      
      <h3 className="mb-1 font-semibold text-foreground text-lg">{name}</h3>
      <p className="mb-4 text-sm text-muted-foreground">{description}</p>
      
      <div className="mb-4 space-y-1 text-sm text-muted-foreground">
        <p>{university}</p>
        <p>{subject} • {members} members</p>
      </div>
      
      <div className="flex gap-2">
        <Button 
          className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg"
        >
          Join group
        </Button>
        <Button 
          variant="outline"
          className="flex-1 rounded-lg"
        >
          View posts
        </Button>
      </div>
    </div>
  );
}
