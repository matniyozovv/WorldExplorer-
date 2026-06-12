"use client";

import { useState, useEffect, useCallback } from "react";

const LOCAL_STORAGE_KEY = "worldexplorer_favorites";

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (stored) {
          setFavorites(JSON.parse(stored));
        }
      } catch (e) {
        console.error("Failed to load favorites from localStorage", e);
      } finally {
        setIsLoaded(true);
      }
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  // Save to localStorage whenever favorites count changes
  const saveFavorites = useCallback((newFavs: string[]) => {
    setFavorites(newFavs);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newFavs));
    } catch (e) {
      console.error("Failed to save favorites to localStorage", e);
    }
  }, []);

  const toggleFavorite = useCallback((cca3: string) => {
    if (!cca3) return;
    setFavorites((prev) => {
      const isFav = prev.includes(cca3);
      const nextFavs = isFav
        ? prev.filter((code) => code !== cca3)
        : [...prev, cca3];
      
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(nextFavs));
      } catch (e) {
        console.error("Failed to save favorites within toggleFavorite", e);
      }
      return nextFavs;
    });
  }, []);

  const isFavorite = useCallback((cca3: string): boolean => {
    return favorites.includes(cca3);
  }, [favorites]);

  const clearAllFavorites = useCallback(() => {
    saveFavorites([]);
  }, [saveFavorites]);

  return {
    favorites,
    isLoaded,
    toggleFavorite,
    isFavorite,
    clearAllFavorites,
  };
}
export default useFavorites;
