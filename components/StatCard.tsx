import React from "react";

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
}

export function StatCard({ icon, label, value }: StatCardProps) {
  return (
    <div
      id={`stat-card-${label.toLowerCase().replace(/\s+/g, "-")}`}
      className="flex items-center gap-4 p-4 rounded-xl border border-zinc-100 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-900/30 transition-all shadow-sm hover:shadow"
    >
      <div className="flex-shrink-0 flex items-center justify-center w-11 h-11 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
          {label}
        </p>
        <p className="mt-0.5 text-base font-semibold text-zinc-900 dark:text-zinc-100 truncate">
          {value || " — "}
        </p>
      </div>
    </div>
  );
}

export default StatCard;
