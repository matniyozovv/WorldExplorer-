"use client";

import React, { useState, useEffect, useMemo, useTransition } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Country } from "@/types";
import { CountryCard } from "./CountryCard";
import { SearchBar } from "./SearchBar";
import { RegionFilter } from "./RegionFilter";
import { SortDropdown } from "./SortDropdown";
import { useDebounce } from "@/hooks/useDebounce";
import { Globe, RefreshCw, XCircle } from "lucide-react";

interface CountriesExplorerProps {
  initialCountries: Country[];
}

export function CountriesExplorer({ initialCountries }: CountriesExplorerProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  // Read initial parameters from URL
  const urlSearch = searchParams.get("q") || "";
  const urlRegion = searchParams.get("region") || "all";
  const urlSort = searchParams.get("sort") || "name-asc";

  // State hooks
  const [searchVal, setSearchVal] = useState(urlSearch);
  const [region, setRegion] = useState(urlRegion);
  const [sortBy, setSortBy] = useState(urlSort);

  // Debounced search query for filtering
  const debouncedSearchQuery = useDebounce(searchVal, 300);

  // Synchronize state when URL parameters change asynchronously to avoid cascading renders
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchVal(searchParams.get("q") || "");
      setRegion(searchParams.get("region") || "all");
      setSortBy(searchParams.get("sort") || "name-asc");
    }, 0);

    return () => clearTimeout(timer);
  }, [searchParams]);

  // Update URL search parameters
  const updateUrlParams = React.useCallback((q: string, reg: string, sort: string) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (reg && reg !== "all") params.set("region", reg);
    if (sort && sort !== "name-asc") params.set("sort", sort);

    const queryStr = params.toString();
    const nextUrl = queryStr ? `${pathname}?${queryStr}` : pathname;

    startTransition(() => {
      router.push(nextUrl, { scroll: false });
    });
  }, [pathname, router]);

  // Trigger URL sync when filters alter
  useEffect(() => {
    updateUrlParams(debouncedSearchQuery, region, sortBy);
  }, [debouncedSearchQuery, region, sortBy, updateUrlParams]);

  // Clear all active filters
  const resetFilters = () => {
    setSearchVal("");
    setRegion("all");
    setSortBy("name-asc");
  };

  // Memoized filter and sort calculation
  const filteredCountries = useMemo(() => {
    let result = [...initialCountries];

    // 1. Filter by Region
    if (region !== "all") {
      result = result.filter(
        (c) => c.region?.toLowerCase() === region.toLowerCase()
      );
    }

    // 2. Filter by Search Query
    if (debouncedSearchQuery.trim()) {
      const q = debouncedSearchQuery.toLowerCase().trim();
      result = result.filter((c) => {
        const common = c.name?.common?.toLowerCase() || "";
        const official = c.name?.official?.toLowerCase() || "";
        const c3 = c.cca3?.toLowerCase() || "";
        const cap = c.capital ? c.capital.join(" ").toLowerCase() : "";
        
        return (
          common.includes(q) ||
          official.includes(q) ||
          c3.includes(q) ||
          cap.includes(q)
        );
      });
    }

    // 3. Perform Sorting
    result.sort((a, b) => {
      if (sortBy === "name-asc") {
        return a.name.common.localeCompare(b.name.common);
      }
      if (sortBy === "name-desc") {
        return b.name.common.localeCompare(a.name.common);
      }
      if (sortBy === "pop-desc") {
        return b.population - a.population;
      }
      if (sortBy === "pop-asc") {
        return a.population - b.population;
      }
      if (sortBy === "area-desc") {
        return b.area - a.area;
      }
      if (sortBy === "area-asc") {
        return a.area - b.area;
      }
      return 0;
    });

    return result;
  }, [initialCountries, debouncedSearchQuery, region, sortBy]);

  return (
    <div className="space-y-8 flex flex-col h-full">
      {/* Search and Filters Layout */}
      <div className="flex flex-col gap-4 p-5 md:p-6 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-850 rounded-2xl shadow-sm transition-all duration-350">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          {/* SearchBar Input */}
          <div className="w-full lg:max-w-md">
            <SearchBar
              value={searchVal}
              onChange={setSearchVal}
              placeholder="Davlat, poytaxt yoki kod bo'yicha..."
            />
          </div>

          {/* Sort Controller */}
          <div className="w-full md:w-auto self-stretch md:self-auto shrink-0 flex items-center justify-end">
            <SortDropdown sortBy={sortBy} onChange={setSortBy} />
          </div>
        </div>

        <div className="border-t border-zinc-100 dark:border-zinc-800 pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          {/* Region Tabs */}
          <div className="w-full">
            <RegionFilter selected={region} onChange={setRegion} />
          </div>

          {/* Results count label */}
          {(debouncedSearchQuery || region !== "all") && (
            <button
              onClick={resetFilters}
              id="btn-explorer-reset-filters"
              className="text-xs font-semibold text-blue-600 dark:text-indigo-400 hover:underline shrink-0 flex items-center gap-1 cursor-pointer"
            >
              Filtrlarni tozalash
            </button>
          )}
        </div>
      </div>

      {/* Grid count list */}
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-zinc-400 dark:text-zinc-550 uppercase tracking-widest flex items-center gap-2">
          <Globe className="h-4 w-4" />
          Davlatlar ({filteredCountries.length})
        </h2>
        {isPending && (
          <span className="flex items-center gap-1.5 text-xs font-semibold text-zinc-405">
            <RefreshCw className="h-3 w-3 animate-spin text-blue-500" />
            Yangilanmoqda...
          </span>
        )}
      </div>

      {/* Grid of Results */}
      {filteredCountries.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCountries.map((c) => (
            <CountryCard key={c.cca3} country={c} />
          ))}
        </div>
      ) : (
        <div
          id="explorer-empty-state"
          className="my-12 py-16 text-center border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-3xl space-y-4 max-w-md mx-auto"
        >
          <div className="flex justify-center text-zinc-300 dark:text-zinc-650">
            <XCircle className="h-16 w-16 stroke-[1.2]" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
              Hech qanday davlat topilmadi
            </h3>
            <p className="text-zinc-500 text-sm max-w-xs mx-auto">
              {"Qidiruv so'zi yoki kriteriyalariga mos keladigan davlat topilmadi. Qidiruv so'zini o'zgartirib ko'ring."}
            </p>
          </div>
          <button
            id="btn-empty-reset-filters"
            onClick={resetFilters}
            className="px-5 py-2.5 bg-blue-600 dark:bg-indigo-600 hover:bg-blue-500 text-white font-medium text-sm rounded-xl transition-all shadow-sm hover:shadow"
          >
            {"Barcha davlatlarni ko'rsatish"}
          </button>
        </div>
      )}
    </div>
  );
}

export default CountriesExplorer;
