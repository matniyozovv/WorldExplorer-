"use client";

import React from "react";
import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChange, placeholder }: SearchBarProps) {
  const handleClear = () => {
    onChange("");
  };

  return (
    <div className="relative w-full">
      {/* Search Icon */}
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-zinc-400 dark:text-zinc-500">
        <Search className="h-5 w-5 transition-colors" />
      </div>

      {/* Input Field */}
      <input
        id="search-countries-input"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || "Davlatlarni nomi bo'yicha qidirish..."}
        className="w-full pl-11 pr-11 py-3 text-sm bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 dark:focus:ring-indigo-500/20 dark:focus:border-indigo-500 transition-all shadow-sm"
      />

      {/* Clear Button */}
      {value && (
        <button
          id="btn-clear-search"
          type="button"
          onClick={handleClear}
          className="absolute inset-y-0 right-4 flex items-center justify-center text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 focus:outline-none cursor-pointer"
          aria-label="Qidiruv matnini tozalash"
        >
          <X className="h-4.5 w-4.5" />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
