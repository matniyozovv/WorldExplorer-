import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Country } from "@/types";
import { formatNumber } from "@/utils/formatters";
import { FavoriteButton } from "./FavoriteButton";
import { MapPin, Users, Globe2 } from "lucide-react";

interface CountryCardProps {
  country: Country;
}

export function CountryCard({ country }: CountryCardProps) {
  const { cca3, name, flags, capital, population, region } = country;
  const commonName = name.common;
  const officialName = name.official;
  const capitalStr = capital && capital.length > 0 ? capital.join(", ") : "—";

  return (
    <div
      id={`country-card-${cca3.toLowerCase()}`}
      className="group relative flex flex-col h-full bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300"
    >
      {/* Favorite Button on top right */}
      <div className="absolute top-3 right-3 z-10">
        <FavoriteButton cca3={cca3} countryName={commonName} />
      </div>

      {/* Main card link */}
      <Link href={`/country/${cca3.toLowerCase()}`} className="flex flex-col h-full cursor-pointer">
        {/* Flag Image container */}
        <div className="relative aspect-[1.6/1] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
          <Image
            src={flags.png || flags.svg || "https://picsum.photos/320/200"}
            alt={`${commonName} bayrog'i`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-108"
            referrerPolicy="no-referrer"
            priority={false}
          />
          {/* Subtle vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10 opacity-70" />
        </div>

        {/* Content */}
        <div className="p-5 flex-1 flex flex-col justify-between">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 group-hover:text-blue-600 dark:group-hover:text-indigo-400 Transition-colors line-clamp-1">
              {commonName}
            </h3>
            <p className="text-xs text-zinc-400 dark:text-zinc-500 font-medium line-clamp-1 mb-3">
              {officialName}
            </p>
          </div>

          <div className="border-t border-zinc-100 dark:border-zinc-800/80 pt-4 mt-auto space-y-2.5">
            <div className="flex items-center text-xs text-zinc-600 dark:text-zinc-300">
              <span className="flex items-center gap-1.5 text-zinc-400 dark:text-zinc-500 w-[80px] font-medium shrink-0">
                <Users className="h-3.5 w-3.5" />
                Aholi
              </span>
              <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                {formatNumber(population)}
              </span>
            </div>

            <div className="flex items-center text-xs text-zinc-600 dark:text-zinc-300">
              <span className="flex items-center gap-1.5 text-zinc-400 dark:text-zinc-500 w-[80px] font-medium shrink-0">
                <Globe2 className="h-3.5 w-3.5" />
                Mintaqa
              </span>
              <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                {region}
              </span>
            </div>

            <div className="flex items-center text-xs text-zinc-600 dark:text-zinc-300">
              <span className="flex items-center gap-1.5 text-zinc-400 dark:text-zinc-500 w-[80px] font-medium shrink-0">
                <MapPin className="h-3.5 w-3.5" />
                Poytaxt
              </span>
              <span className="font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                {capitalStr}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default CountryCard;
