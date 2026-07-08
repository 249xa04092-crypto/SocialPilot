import React from 'react';
import { cn } from '@/lib/utils';
import { ChevronDown } from 'lucide-react';

interface ChartCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}

export function ChartCard({ title, subtitle, action, children, className, ...props }: ChartCardProps) {
  return (
    <div className={cn("bg-card text-card-foreground rounded-xl border border-card-border shadow-sm overflow-hidden flex flex-col", className)} {...props}>
      <div className="p-5 border-b border-border flex items-center justify-between">
        <div>
          <h3 className="font-semibold">{title}</h3>
          {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
        </div>
        
        {action ? action : (
          <button className="text-xs flex items-center gap-1 text-muted-foreground hover:text-foreground bg-secondary px-2.5 py-1.5 rounded-md transition-colors">
            Weekly <ChevronDown className="w-3 h-3" />
          </button>
        )}
      </div>
      <div className="p-5 flex-1 w-full h-full min-h-[300px]">
        {children}
      </div>
    </div>
  );
}