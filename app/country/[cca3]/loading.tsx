import React from "react";
import { ArrowLeft } from "lucide-react";

export default function CountryDetailLoading() {
  return (
    <div className="space-y-8 py-4 animate-pulse">
      {/* Toolbar skeleton */}
      <div className="flex items-center justify-between">
        <div className="h-10 bg-zinc-200 dark:bg-zinc-800 rounded-xl w-32" />
        <div className="h-10 bg-zinc-200 dark:bg-zinc-800 rounded-full w-10" />
      </div>

      {/* Main grids skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column - Flag skeleton */}
        <div className="lg:col-span-12 xl:col-span-5 space-y-4">
          <div className="aspect-[1.6/1] bg-zinc-200 dark:bg-zinc-850 rounded-2xl w-full" />
          <div className="h-14 bg-zinc-150 dark:bg-zinc-900 rounded-xl w-full" />
        </div>

        {/* Right Column - fields skeleton */}
        <div className="lg:col-span-12 xl:col-span-7 space-y-6">
          <div className="space-y-2">
            <div className="h-9 bg-zinc-200 dark:bg-zinc-805 rounded-xl w-1/3" />
            <div className="h-4 bg-zinc-150 dark:bg-zinc-900 rounded w-1/2" />
          </div>

          {/* Quick Statistics skeletons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="h-20 bg-zinc-150 dark:bg-zinc-900 rounded-2xl" />
            <div className="h-20 bg-zinc-150 dark:bg-zinc-900 rounded-2xl" />
            <div className="h-20 bg-zinc-150 dark:bg-zinc-900 rounded-2xl" />
            <div className="h-20 bg-zinc-150 dark:bg-zinc-900 rounded-2xl" />
          </div>

          {/* Details list skeleton */}
          <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-150/40 dark:border-zinc-850 rounded-2xl space-y-4">
            <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded-md w-1/4" />
            <div className="space-y-3 pt-2">
              <div className="flex justify-between">
                <div className="h-3 bg-zinc-100 dark:bg-zinc-850 rounded w-1/4" />
                <div className="h-3 bg-zinc-250 dark:bg-zinc-800 rounded w-1/3" />
              </div>
              <div className="flex justify-between">
                <div className="h-3 bg-zinc-100 dark:bg-zinc-850 rounded w-1/4" />
                <div className="h-3 bg-zinc-250 dark:bg-zinc-800 rounded w-1/3" />
              </div>
              <div className="flex justify-between">
                <div className="h-3 bg-zinc-100 dark:bg-zinc-850 rounded w-1/4" />
                <div className="h-3 bg-zinc-250 dark:bg-zinc-800 rounded w-1/3" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
