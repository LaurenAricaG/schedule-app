import { ReactNode } from "react";
import { cn } from "@/utils/cn.utils";

export interface TableColumn {
  header: string;
  className?: string;
}

interface CardTableProps {
  columns: TableColumn[];
  children: ReactNode;
  className?: string;
}

export function CardTable({ columns, children, className }: CardTableProps) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-surface-card border border-black/5 dark:border-white/5 overflow-hidden shadow-sm",
        className,
      )}
    >
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-black/5 dark:border-white/5 bg-surface-low/30">
              {columns.map((col, i) => (
                <th
                  key={i}
                  className={cn(
                    "px-6 py-4 text-xs font-bold uppercase tracking-wider text-foreground-muted/60",
                    col.className,
                  )}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5 dark:divide-white/5">
            {children}
          </tbody>
        </table>
      </div>
    </div>
  );
}
