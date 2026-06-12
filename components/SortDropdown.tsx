"use client";

import React from "react";
import { ArrowUpDown } from "lucide-react";

interface SortDropdownProps {
  sortBy: string;
  onChange: (val: string) => void;
}

export const SORT_OPTIONS = [
  { value: "name-asc", label: "Nomi bo'yicha (A - Z)" },
  { value: "name-desc", label: "Nomi bo'yicha (Z - A)" },
  { value: "pop-desc", label: "Aholi: Ko'pdan kamga" },
  { value: "pop-asc", label: "Aholi: Kamdan ko'pga" },
  { value: "area-desc", label: "Maydon: Kattadan kichikka" },
  { value: "area-asc", label: "Maydon: Kichikdan kattaga" },
];

export function SortDropdown({ sortBy, onChange }: SortDropdownProps) {
  return (
    <div className="relative flex items-center w-full md:w-auto">
      <div className="absolute left-3.5 pointer-events-none text-zinc-400 dark:text-zinc-500">
        <ArrowUpDown className="h-4 w-4" />
      </div>
      <select
        id="sort-countries-select"
        value={sortBy}
        onChange={(e) => onChange(e.target.value)}
        className="w-full md:w-auto pl-10 pr-9 py-2.5 text-xs md:text-sm bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 text-zinc-700 dark:text-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 dark:focus:ring-indigo-500/20 dark:focus:border-indigo-500 transition-all shadow-sm cursor-pointer appearance-none font-semibold"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <div className="absolute right-3.5 pointer-events-none flex items-center text-zinc-400 dark:text-zinc-500">
        <svg
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </div>
  );
}

export default SortDropdown;
