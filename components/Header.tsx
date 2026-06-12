"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Heart, Globe, Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export function Header() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  const isHome = pathname === "/";
  const isFavorites = pathname === "/favorites";

  return (
    <header
      id="main-header"
      className="sticky top-0 z-50 w-full border-b border-zinc-200/60 dark:border-zinc-800/80 bg-white/85 dark:bg-zinc-950/85 backdrop-blur-md transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          href="/"
          id="logo-link"
          className="flex items-center gap-2.5 font-extrabold text-xl text-zinc-900 dark:text-white tracking-tight hover:opacity-90 active:scale-98 transition-all"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-white shadow-md shadow-blue-500/20">
            <Globe className="h-5 w-5 animate-spin-slow" />
          </div>
          <span className="bg-gradient-to-r from-zinc-900 via-zinc-850 to-zinc-700 dark:from-white dark:to-zinc-300 bg-clip-text text-transparent">
            WorldExplorer
          </span>
        </Link>

        {/* Navigation & Actions */}
        <div className="flex items-center gap-3 md:gap-6">
          <nav className="flex items-center gap-1 md:gap-2">
            <Link
              href="/"
              id="nav-link-home"
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all ${
                isHome
                  ? "bg-zinc-150/70 dark:bg-zinc-800/80 text-blue-600 dark:text-indigo-400"
                  : "text-zinc-650 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-900/30"
              }`}
            >
              <Compass className="h-4 w-4" />
              Bosh sahifa
            </Link>

            <Link
              href="/favorites"
              id="nav-link-favorites"
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all ${
                isFavorites
                  ? "bg-zinc-150/70 dark:bg-zinc-800/80 text-rose-500 dark:text-rose-400"
                  : "text-zinc-650 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-900/30"
              }`}
            >
              <Heart className="h-4 w-4" />
              Sevimli
            </Link>
          </nav>

          {/* Theme Toggle Button */}
          <button
            id="btn-theme-toggle"
            onClick={toggleTheme}
            aria-label="Mavzuni almashtirish"
            className="p-2.5 rounded-xl border border-zinc-200/65 dark:border-zinc-800/80 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 bg-white/50 dark:bg-zinc-900/50 hover:bg-zinc-55 dark:hover:bg-zinc-800 transition-all shadow-sm cursor-pointer"
          >
            {theme === "dark" ? (
              <Sun className="h-4.5 w-4.5 text-amber-400" />
            ) : (
              <Moon className="h-4.5 w-4.5 text-indigo-650" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
