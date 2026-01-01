import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: string;
  trendUp?: boolean;
  className?: string;
  iconBgColor?: string;
}

export function StatCard({ 
  title, 
  value, 
  icon, 
  trend, 
  trendUp, 
  className,
  iconBgColor = 'bg-primary/10'
}: StatCardProps) {
  return (
    <div className={cn(
      'bg-card rounded-2xl p-6 shadow-soft border border-border/50 hover:shadow-medium transition-all duration-200',
      className
    )}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold text-foreground mt-2">{value}</p>
          {trend && (
            <p className={cn(
              'text-sm font-medium mt-2',
              trendUp ? 'text-accent' : 'text-destructive'
            )}>
              {trendUp ? '↑' : '↓'} {trend}
            </p>
          )}
        </div>
        <div className={cn('p-3 rounded-xl', iconBgColor)}>
          {icon}
        </div>
      </div>
    </div>
  );
}
