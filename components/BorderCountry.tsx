import React from "react";
import Link from "next/link";

interface BorderCountryProps {
  code: string;
  name?: string;
}

export function BorderCountry({ code, name }: BorderCountryProps) {
  return (
    <Link
      id={`border-link-${code}`}
      href={`/country/${code.toLowerCase()}`}
      className="inline-flex items-center justify-center px-4 py-1.5 border border-zinc-200/60 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs font-semibold text-zinc-700 dark:text-zinc-300 rounded-xl shadow-sm hover:shadow-md hover:border-zinc-300 dark:hover:border-zinc-700 hover:scale-105 active:scale-95 transition-all text-center min-w-[70px]"
    >
      {name || code}
    </Link>
  );
}

export default BorderCountry;
