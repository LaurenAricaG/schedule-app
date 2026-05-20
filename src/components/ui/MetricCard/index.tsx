import { ReactNode } from "react";
import { cn } from "@/utils/cn.utils";

interface MetricCardProps {
  title: string;
  value: string | number;
  valueColor?: string;
  icon?: ReactNode;
  footerText: string;
  footerColorClass: string;
  isMain?: boolean;
}

export function MetricCard({
  title,
  value,
  valueColor = "text-foreground",
  icon,
  footerText,
  footerColorClass,
  isMain = false,
}: MetricCardProps) {
  if (isMain) {
    return (
      <div className="relative group overflow-hidden rounded-4xl bg-linear-to-br from-primary to-primary/70 p-8 text-white shadow-2xl shadow-primary/20 hover:scale-[1.02] transition-transform duration-500">
        <div className="relative z-10 space-y-4">
          <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center">
            {icon}
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest opacity-70">
              {title}
            </p>
            <h2 className="text-5xl font-black leading-none mt-1">{value}</h2>
          </div>
        </div>
        <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
      </div>
    );
  }

  return (
    <div className="rounded-4xl bg-surface-card border border-black/5 dark:border-white/5 p-8 flex flex-col justify-between shadow-sm hover:bg-surface-low/30 transition-colors">
      <div className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-widest text-foreground-muted/60 text-right">
          {title}
        </p>
        <p className={cn("text-5xl font-black", valueColor)}>{value}</p>
      </div>
      <div className="flex items-center gap-2 mt-6">
        {icon}
        <span
          className={cn(
            "text-[11px] font-bold uppercase tracking-wider",
            footerColorClass
          )}
        >
          {footerText}
        </span>
      </div>
    </div>
  );
}
