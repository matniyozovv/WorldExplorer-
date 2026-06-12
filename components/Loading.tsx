import React from "react";

export function Loading() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 animate-pulse">
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          id={`skeleton-card-${i}`}
          className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800/80 rounded-2xl overflow-hidden shadow-sm flex flex-col h-full"
        >
          {/* Flag skeleton */}
          <div className="relative aspect-[1.6/1] bg-zinc-200 dark:bg-zinc-800 w-full" />

          {/* Texts skeleton */}
          <div className="p-5 flex-1 flex flex-col space-y-4">
            <div className="space-y-2">
              <div className="h-5 bg-zinc-200 dark:bg-zinc-800 rounded-md w-3/4" />
              <div className="h-3.5 bg-zinc-100 dark:bg-zinc-800/60 rounded-md w-1/2" />
            </div>

            <div className="border-t border-zinc-100 dark:border-zinc-800 pt-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="h-3 bg-zinc-100 dark:bg-zinc-800 rounded w-1/4" />
                <div className="h-3 bg-zinc-200 dark:bg-zinc-800 rounded w-1/3" />
              </div>
              <div className="flex items-center justify-between">
                <div className="h-3 bg-zinc-100 dark:bg-zinc-800 rounded w-1/4" />
                <div className="h-3 bg-zinc-200 dark:bg-zinc-800 rounded w-1/3" />
              </div>
              <div className="flex items-center justify-between">
                <div className="h-3 bg-zinc-100 dark:bg-zinc-800 rounded w-1/4" />
                <div className="h-3 bg-zinc-200 dark:bg-zinc-800 rounded w-1/3" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Loading;
