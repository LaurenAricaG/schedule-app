import { IconType } from "react-icons";
import { cn } from "@/utils/cn.utils";
import LazyLink from "@/components/ui/LazyLink";
import { FiArrowRight, FiTrendingUp, FiTrendingDown } from "react-icons/fi";

interface StatCardProps {
  label: string;
  value: string | number;
  subText?: string;
  subType?: "up" | "down" | "neutral";
  icon: IconType;
  colorClass: string; // e.g., 'bg-primary'
  link?: string;
}

export function StatCard({
  label,
  value,
  subText,
  subType = "neutral",
  icon: Icon,
  colorClass,
  link,
}: StatCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-surface-card p-6 border border-black/5 dark:border-white/5 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
      <div className="flex items-center justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-widest text-foreground-muted/60">
            {label}
          </p>
          <p className="text-3xl font-bold text-foreground">{value}</p>
          {subText && (
            <span
              className={cn(
                "inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full",
                subType === "up" && "bg-success/10 text-success",
                subType === "down" && "bg-error/10 text-error",
                subType === "neutral" && "bg-foreground/5 text-foreground-muted"
              )}
            >
              {subType === "up" && <FiTrendingUp size={10} />}
              {subType === "down" && <FiTrendingDown size={10} />}
              {subText}
            </span>
          )}
        </div>
        <div
          className={cn(
            "p-3 rounded-xl text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6",
            colorClass
          )}
        >
          <Icon size={24} />
        </div>
      </div>

      {link && (
        <LazyLink
          href={link}
          className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0"
        >
          Gestionar <FiArrowRight />
        </LazyLink>
      )}

      <div
        className={cn(
          "absolute -right-8 -bottom-8 w-24 h-24 rounded-full opacity-5 transition-transform duration-500 group-hover:scale-150",
          colorClass
        )}
      />
    </div>
  );
}
