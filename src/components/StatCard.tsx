import React from 'react';
import { cn } from '@/lib/utils';
import { LucideIcon, ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface StatCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  value: string | number;
  change?: number;
  icon: LucideIcon;
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'orange';
}

const variants = {
  primary: 'bg-primary/10 text-primary',
  success: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400',
  warning: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400',
  danger: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
  info: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
  orange: 'bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400',
};

export function StatCard({ title, value, change, icon: Icon, variant = 'primary', className, ...props }: StatCardProps) {
  const isPositive = change !== undefined && change >= 0;

  return (
    <div className={cn("bg-card text-card-foreground rounded-xl border border-card-border p-5 shadow-sm transition-all hover:shadow-md", className)} {...props}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
          <h3 className="text-2xl font-bold tracking-tight">{value}</h3>
          
          {change !== undefined && (
            <div className="flex items-center mt-2">
              <span className={cn("flex items-center text-xs font-medium", isPositive ? "text-green-600" : "text-red-600")}>
                {isPositive ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                {Math.abs(change)}%
              </span>
              <span className="text-xs text-muted-foreground ml-2">vs last month</span>
            </div>
          )}
        </div>
        
        <div className={cn("p-3 rounded-lg flex items-center justify-center", variants[variant])}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}