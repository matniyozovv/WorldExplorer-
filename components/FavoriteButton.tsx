"use client";

import React from "react";
import { Heart } from "lucide-react";
import { useFavorites } from "@/hooks/useFavorites";

interface FavoriteButtonProps {
  cca3: string;
  countryName?: string;
}

export function FavoriteButton({ cca3, countryName }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite, isLoaded } = useFavorites();

  if (!cca3) return null;
  const active = isFavorite(cca3);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(cca3);
  };

  return (
    <button
      id={`btn-favorite-${cca3}`}
      onClick={handleClick}
      aria-label={`${countryName || "Davlat"}ni sevimli qilish`}
      className={`relative inline-flex items-center justify-center p-2.5 rounded-full transition-all duration-300 focus:outline-none cursor-pointer border ${
        active
          ? "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900/30 text-rose-500 hover:bg-rose-100/50 dark:hover:bg-rose-950/40"
          : "bg-white/80 dark:bg-zinc-900/80 border-zinc-200/80 dark:border-zinc-800/80 text-zinc-400 dark:text-zinc-500 hover:text-rose-500 hover:bg-red-50 dark:hover:bg-red-950/10 hover:border-red-200 dark:hover:border-red-900/30"
      }`}
    >
      <Heart
        className={`h-5 w-5 transition-transform duration-300 ${
          active ? "fill-rose-500 scale-110" : "scale-100"
        }`}
      />
      {!isLoaded && (
        <span className="absolute inset-0 bg-zinc-100 dark:bg-zinc-800 animate-pulse rounded-full" />
      )}
    </button>
  );
}

export default FavoriteButton;
