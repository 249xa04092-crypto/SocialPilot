import React from 'react';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';

export function Table({ className, children, ...props }: React.HTMLAttributes<HTMLTableElement>) {
  return (
    <div className="w-full overflow-auto">
      <table className={cn("w-full text-sm text-left", className)} {...props}>
        {children}
      </table>
    </div>
  );
}

export function TableHeader({ className, children, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <thead className={cn("bg-secondary text-secondary-foreground uppercase font-semibold text-xs", className)} {...props}>
      {children}
    </thead>
  );
}

export function TableBody({ className, children, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <tbody className={cn("divide-y divide-border", className)} {...props}>
      {children}
    </tbody>
  );
}

export function TableRow({ className, children, ...props }: React.HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr className={cn("hover:bg-muted/50 transition-colors", className)} {...props}>
      {children}
    </tr>
  );
}

export function TableHead({ className, children, ...props }: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th className={cn("px-4 py-3 font-medium whitespace-nowrap", className)} {...props}>
      {children}
    </th>
  );
}

export function TableCell({ className, children, ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return (
    <td className={cn("px-4 py-4 whitespace-nowrap align-middle", className)} {...props}>
      {children}
    </td>
  );
}

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export function TableCheckbox({ className, ...props }: CheckboxProps) {
  return (
    <div className="relative flex items-center justify-center">
      <input 
        type="checkbox" 
        className={cn(
          "peer appearance-none w-4 h-4 border border-input rounded flex-shrink-0 cursor-pointer checked:bg-primary checked:border-0",
          className
        )}
        {...props}
      />
      <Check className="absolute w-3 h-3 text-white pointer-events-none opacity-0 peer-checked:opacity-100" />
    </div>
  );
}

export function TablePagination() {
  return (
    <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-card">
      <div className="text-sm text-muted-foreground">
        Showing <span className="font-medium text-foreground">1</span> to <span className="font-medium text-foreground">10</span> of <span className="font-medium text-foreground">97</span> results
      </div>
      <div className="flex gap-1">
        <button className="p-1 rounded-md border border-input text-muted-foreground hover:bg-secondary disabled:opacity-50">
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button className="px-2.5 py-1 rounded-md bg-primary text-primary-foreground text-sm font-medium">1</button>
        <button className="px-2.5 py-1 rounded-md hover:bg-secondary text-sm font-medium">2</button>
        <button className="px-2.5 py-1 rounded-md hover:bg-secondary text-sm font-medium">3</button>
        <span className="px-2 py-1">...</span>
        <button className="p-1 rounded-md border border-input text-muted-foreground hover:bg-secondary">
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}