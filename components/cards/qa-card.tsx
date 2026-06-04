import { MessageCircle, Badge as BadgeIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface QACardProps {
  title: string;
  category: string;
  university: string;
  status: 'Answered' | 'Unanswered';
  answers: number;
  askedBy: string;
  when: string;
}

export function QACard({
  title,
  category,
  university,
  status,
  answers,
  askedBy,
  when,
}: QACardProps) {
  return (
    <div className="rounded-lg border border-border bg-card p-6 hover:shadow-md transition-shadow">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex gap-2">
          <Badge variant="secondary" className="text-xs">
            {category}
          </Badge>
          <Badge variant="secondary" className="text-xs">
            {university}
          </Badge>
        </div>
        <Badge 
          className={`text-xs ${status === 'Answered' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'} border-0`}
        >
          {status === 'Answered' ? '✓ Answered' : 'Unanswered'}
        </Badge>
      </div>
      
      <h3 className="mb-3 font-semibold text-foreground text-lg">{title}</h3>
      
      <p className="mb-4 text-sm text-muted-foreground">
        Asked by {askedBy} • {when}
      </p>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MessageCircle className="h-4 w-4" />
          <span>{answers} Answers</span>
        </div>
        <Button 
          variant="ghost"
          className="text-foreground hover:bg-secondary"
        >
          View thread
        </Button>
      </div>
    </div>
  );
}
