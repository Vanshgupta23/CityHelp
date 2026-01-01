import { Badge } from '@/components/ui/badge';
import { MapPin, Calendar, ChevronRight } from 'lucide-react';
import { Issue, categories } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface IssueCardProps {
  issue: Issue;
  onClick?: () => void;
  compact?: boolean;
}

const statusVariants = {
  'pending': 'pending',
  'in-progress': 'inProgress',
  'resolved': 'resolved',
} as const;

const priorityColors = {
  low: 'bg-secondary text-secondary-foreground',
  medium: 'bg-warning/20 text-warning',
  high: 'bg-destructive/20 text-destructive',
};

export function IssueCard({ issue, onClick, compact = false }: IssueCardProps) {
  const category = categories.find(c => c.value === issue.category);
  const formattedDate = new Date(issue.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  if (compact) {
    return (
      <div 
        onClick={onClick}
        className="bg-card rounded-xl p-4 border border-border/50 shadow-soft hover:shadow-medium transition-all duration-200 cursor-pointer group"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{category?.icon}</span>
            <div>
              <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                {issue.title}
              </p>
              <p className="text-sm text-muted-foreground">{issue.id}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={statusVariants[issue.status]}>
              {issue.status.replace('-', ' ')}
            </Badge>
            <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      onClick={onClick}
      className="bg-card rounded-2xl p-6 border border-border/50 shadow-soft hover:shadow-medium transition-all duration-200 cursor-pointer group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{category?.icon}</span>
          <div>
            <p className="text-sm font-medium text-muted-foreground">{category?.label}</p>
            <p className="text-xs text-muted-foreground">{issue.id}</p>
          </div>
        </div>
        <Badge variant={statusVariants[issue.status]}>
          {issue.status.replace('-', ' ')}
        </Badge>
      </div>
      
      <h3 className="font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
        {issue.title}
      </h3>
      
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
        {issue.description}
      </p>
      
      <div className="flex items-center justify-between pt-4 border-t border-border/50">
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4" />
          <span className="truncate max-w-[180px]">{issue.location.address}</span>
        </div>
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Calendar className="w-4 h-4" />
          <span>{formattedDate}</span>
        </div>
      </div>
      
      <div className="flex items-center justify-between mt-4">
        <span className={cn('px-2 py-1 rounded-md text-xs font-medium', priorityColors[issue.priority])}>
          {issue.priority.toUpperCase()} PRIORITY
        </span>
        <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
      </div>
    </div>
  );
}
