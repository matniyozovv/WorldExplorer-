"use client";

import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { useFavorites } from "@/hooks/useFavorites";
import { Country } from "@/types";
import { CountryCard } from "@/components/CountryCard";
import { Loading } from "@/components/Loading";
import { ErrorMessage } from "@/components/ErrorMessage";
import { Heart, Trash2, Compass, Sparkles } from "lucide-react";

export default function FavoritesPage() {
  const { favorites, isLoaded: hookLoaded, clearAllFavorites } = useFavorites();
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all countries once to easily filter favorites on the client
  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const res = await fetch("/api/countries");
        if (!res.ok) {
          throw new Error("Davlatlarni serverdan yuklashda muammo yuz berdi");
        }
        const data = await res.json();
        if (Array.isArray(data)) {
          setCountries(data);
        } else {
          setCountries([]);
        }
      } catch (err: any) {
        console.error("Failed to load countries in favorites", err);
        setError(err?.message || "Ulanish xatosi");
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Filter countries that are marked as favorites in localStorage
  const favoriteCountries = useMemo(() => {
    if (!hookLoaded || loading) return [];
    const upperFavs = favorites.map((code) => code.toUpperCase());
    return countries.filter((c) => upperFavs.includes(c.cca3.toUpperCase()));
  }, [countries, favorites, hookLoaded, loading]);

  const showSkeleton = loading || !hookLoaded;

  return (
    <div className="space-y-8 py-4">
      {/* Page Title & Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-5">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 flex items-center gap-2.5">
            <Heart className="h-8 w-8 text-rose-500 fill-rose-500 animate-pulse" />
            Sevimli Davlatlar
          </h1>
          <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-455 font-semibold">
            {"Siz tanlagan va tez-tez kuzatib turadigan davlatlar shaxsiy to'plami."}
          </p>
        </div>

        {favoriteCountries.length > 0 && (
          <button
            id="btn-clear-all-favorites"
            onClick={clearAllFavorites}
            className="inline-flex items-center gap-2 px-4 py-2 border border-rose-200 hover:border-rose-300 dark:border-rose-900/30 bg-rose-50/50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 text-xs md:text-sm font-semibold rounded-xl hover:bg-rose-100/50 active:scale-98 transition-all duration-200 cursor-pointer shadow-sm hover:shadow"
          >
            <Trash2 className="h-4 w-4" />
            Hammasini tozalash
          </button>
        )}
      </div>

      {/* Primary body view */}
      {showSkeleton ? (
        <Loading />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : favoriteCountries.length > 0 ? (
        <div className="space-y-6">
          {/* Quick Info panel */}
          <div className="p-4 bg-blue-50/40 dark:bg-zinc-900/30 border border-blue-100/40 dark:border-zinc-800/80 rounded-2xl flex items-center gap-3 text-sm text-blue-700 dark:text-indigo-300">
            <Sparkles className="h-5 w-5 text-blue-500 shrink-0" />
            <span className="font-semibold">
              {`Sizda jami ${favoriteCountries.length} ta sevimli davlat saqlangan. Ularga tegishli ma'lumotlarni tezkor suratda ko'rishingiz mumkin.`}
            </span>
          </div>

          {/* Grid Layout of Favorite Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favoriteCountries.map((c) => (
              <CountryCard key={c.cca3} country={c} />
            ))}
          </div>
        </div>
      ) : (
        /* Empty State */
        <div
          id="favorites-empty-state"
          className="my-16 py-20 text-center border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-3xl space-y-5 max-w-md mx-auto"
        >
          <div className="relative flex justify-center text-rose-200 dark:text-rose-950/40">
            <Heart className="h-20 w-20 stroke-[1.1] animate-bounce" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-zinc-905 dark:text-zinc-100">
              {"Hali sevimli davlat qo'shilmagan"}
            </h3>
            <p className="text-zinc-500 text-sm max-w-xs mx-auto">
              {"Bosh sahifaga o'ting va sevimli qilmoqchi bo'lgan davlatlaringizni burchagidagi yurakcha tugmasi orqali belgilang."}
            </p>
          </div>
          <div>
            <Link
              id="btn-favorites-go-home"
              href="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 dark:bg-indigo-600 hover:bg-blue-500 text-white font-semibold text-sm rounded-xl transition-all shadow shadow-blue-500/10 active:scale-98 cursor-pointer"
            >
              <Compass className="h-4 w-4" />
              {"Davlatlarni ko'rish"}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
