"use client";

import React from "react";

interface RegionFilterProps {
  selected: string;
  onChange: (region: string) => void;
}

const REGIONS = [
  { id: "all", label: "Barchasi" },
  { id: "africa", label: "Afrika" },
  { id: "americas", label: "Amerika" },
  { id: "asia", label: "Osiyo" },
  { id: "europe", label: "Yevropa" },
  { id: "oceania", label: "Okeaniya" },
];

export function RegionFilter({ selected, onChange }: RegionFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 items-center w-full">
      <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mr-2 hidden md:inline">
        Mintaqa:
      </span>
      <div className="flex gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none w-full md:w-auto -mx-4 px-4 md:mx-0 md:px-0">
        {REGIONS.map((region) => {
          const isActive = selected.toLowerCase() === region.id;
          return (
            <button
              key={region.id}
              id={`btn-region-${region.id}`}
              onClick={() => onChange(region.id)}
              className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-xl whitespace-nowrap transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-blue-600 dark:bg-indigo-600 text-white shadow-md shadow-blue-500/10 dark:shadow-indigo-500/15"
                  : "bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800/80 text-zinc-650 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800"
              }`}
            >
              {region.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default RegionFilter;
