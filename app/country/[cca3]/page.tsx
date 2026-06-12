import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCountryByCode } from "@/lib/api";
import { StatCard } from "@/components/StatCard";
import { BorderCountry } from "@/components/BorderCountry";
import { FavoriteButton } from "@/components/FavoriteButton";
import { formatNumber, formatArea } from "@/utils/formatters";
import {
  ArrowLeft,
  Users,
  Compass,
  MapPin,
  Globe,
  Coins,
  Languages,
  Clock,
  ExternalLink,
} from "lucide-react";

interface CountryPageProps {
  params: Promise<{ cca3: string }>;
}

// Generate dynamic metadata for SEO
export async function generateMetadata({ params }: CountryPageProps) {
  const resolvedParams = await params;
  const country = await getCountryByCode(resolvedParams.cca3);

  if (!country) {
    return {
      title: "Davlat topilmadi • WorldExplorer",
      description: "Biz siz qidirayotgan davlat ma'lumotlarini topa olmadik.",
    };
  }

  const commonName = country.name.common;
  const officialName = country.name.official;
  const capitalStr = country.capital ? country.capital.join(", ") : "—";

  return {
    title: `${commonName} • Davlat Ma'lumotlari - WorldExplorer`,
    description: `${commonName} (${officialName}) haqida to'liq entsiklopedik ma'lumotlar: Aholisi: ${formatNumber(country.population)}, Poytaxti: ${capitalStr}, Hududi: ${formatArea(country.area)}.`,
  };
}

export default async function CountryDetailPage({ params }: CountryPageProps) {
  const resolvedParams = await params;
  const country = await getCountryByCode(resolvedParams.cca3);

  if (!country) {
    notFound();
  }

  const {
    cca3,
    name,
    flags,
    capital,
    population,
    region,
    subregion,
    languages,
    currencies,
    borders,
    area,
    timezones,
    tld,
  } = country;

  const commonName = name.common;
  const officialName = name.official;
  const capitalStr = capital && capital.length > 0 ? capital.join(", ") : "—";
  const subregionStr = subregion || "—";
  const tldStr = tld && tld.length > 0 ? tld.join(", ") : "—";
  const timezonesStr = timezones && timezones.length > 0 ? timezones.slice(0, 3).join(", ") : "—";

  // Parse languages
  const tongues = languages ? Object.values(languages).join(", ") : "—";

  // Parse currencies
  const money = currencies
    ? Object.values(currencies)
        .map((curr) => `${curr.name} (${curr.symbol || ""})`)
        .join(", ")
    : "—";

  // Resolve bordering country codes to names in parallel for ultra-premium UX
  const resolvedBorders = borders && borders.length > 0
    ? await Promise.all(
        borders.map(async (code) => {
          const borderObj = await getCountryByCode(code.toLowerCase());
          return {
            code,
            name: borderObj ? borderObj.name.common : code,
          };
        })
      )
    : [];

  return (
    <div className="space-y-8 py-4">
      {/* Back button and actions toolbar */}
      <div id="country-toolbar" className="flex items-center justify-between">
        <Link
          id="btn-country-back"
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-sm font-semibold text-zinc-700 dark:text-zinc-300 rounded-xl transition-all shadow-sm active:scale-98 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Orqaga qaytish
        </Link>

        {/* Floating Toggle Favorite in Detail Toolbar */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-zinc-400 dark:text-zinc-550 font-bold uppercase tracking-wider hidden sm:inline">
            {"Sevimlilarga qo'shish:"}
          </span>
          <FavoriteButton cca3={cca3} countryName={commonName} />
        </div>
      </div>

      {/* Main detail layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column - Big Flag Showcase */}
        <div className="lg:col-span-12 xl:col-span-5 space-y-4">
          <div className="relative aspect-[1.6/1] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/80 rounded-2xl shadow-md">
            <Image
              src={flags.svg || flags.png || "https://picsum.photos/600/400"}
              alt={`${commonName} milliy bayrog'i`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
              referrerPolicy="no-referrer"
              priority
            />
          </div>
          
          <div className="p-4 bg-zinc-50/55 dark:bg-zinc-900/10 border border-zinc-100 dark:border-zinc-850/60 rounded-xl text-center">
            <p className="text-xs text-zinc-400 dark:text-zinc-550 font-semibold uppercase tracking-wider">
              {commonName} 3-harfli kod (cca3)
            </p>
            <p className="text-lg font-mono font-bold text-zinc-805 dark:text-zinc-200 mt-0.5">
              {cca3}
            </p>
          </div>
        </div>

        {/* Right Column - Comprehensive stats and lists */}
        <div className="lg:col-span-12 xl:col-span-7 space-y-6">
          <div className="space-y-1">
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
              {commonName}
            </h1>
            <p className="text-sm md:text-base text-zinc-400 dark:text-zinc-500 font-semibold">
              Rasmiy nomi: <span className="italic font-medium">{officialName}</span>
            </p>
          </div>

          {/* Quick Statistics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <StatCard
              icon={<Users className="h-5 w-5" />}
              label="Aholi"
              value={formatNumber(population)}
            />
            <StatCard
              icon={<Compass className="h-5 w-5" />}
              label="Maydon"
              value={`${formatNumber(area)} km²`}
            />
            <StatCard
              icon={<MapPin className="h-5 w-5" />}
              label="Poytaxt"
              value={capitalStr}
            />
            <StatCard
              icon={<Globe className="h-5 w-5" />}
              label="Mintaqa"
              value={region}
            />
          </div>

          {/* Descriptive Information List */}
          <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-850 rounded-2xl shadow-sm space-y-4">
            <h3 className="text-sm font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest border-b border-zinc-100 dark:border-zinc-800 pb-2">
              {"Batafsil ma'lumotlar"}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 text-sm">
              <div className="flex justify-between items-center py-1 border-b border-zinc-50 dark:border-zinc-800/40">
                <span className="text-zinc-400 dark:text-zinc-500 font-medium">Quyi mintaqa:</span>
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">{subregionStr}</span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-zinc-50 dark:border-zinc-800/40">
                <span className="text-zinc-400 dark:text-zinc-500 font-medium">Top-level Domain:</span>
                <span className="font-mono font-semibold text-zinc-800 dark:text-zinc-200">{tldStr}</span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-zinc-50 dark:border-zinc-800/40">
                <span className="text-zinc-400 dark:text-zinc-500 font-medium">Valyutalar:</span>
                <span className="font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-1">
                  <Coins className="h-3.5 w-3.5 text-zinc-400" />
                  {money}
                </span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-zinc-50 dark:border-zinc-800/40">
                <span className="text-zinc-400 dark:text-zinc-500 font-medium font-sans">Tillar:</span>
                <span className="font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-1">
                  <Languages className="h-3.5 w-3.5 text-zinc-400" />
                  {tongues}
                </span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-zinc-50 dark:border-zinc-800/40 md:col-span-2">
                <span className="text-zinc-400 dark:text-zinc-500 font-medium">Vaqt mintaqalari:</span>
                <span className="font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-zinc-400" />
                  {timezonesStr}
                </span>
              </div>
            </div>
          </div>

          {/* Border Countries Badges block */}
          <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-850 rounded-2xl shadow-sm space-y-4">
            <h3 className="text-sm font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
              Chegaradosh Davlatlar
            </h3>

            {resolvedBorders.length > 0 ? (
              <div id="border-countries-container" className="flex flex-wrap gap-2.5">
                {resolvedBorders.map((b) => (
                  <BorderCountry key={b.code} code={b.code} name={b.name} />
                ))}
              </div>
            ) : (
              <p className="text-sm text-zinc-500 dark:text-zinc-550 italic">
                {"Bu mamlakat o'z hududida hech qanday chegaradosh davlatga ega emas (orol davlat bo'lishi mumkin)."}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
