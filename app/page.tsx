import React, { Suspense } from "react";
import { getAllCountries } from "@/lib/api";
import { CountriesExplorer } from "@/components/CountriesExplorer";
import { Loading } from "@/components/Loading";
import { ErrorMessage } from "@/components/ErrorMessage";
import { Compass } from "lucide-react";
import { Country } from "@/types";

export const revalidate = 3600; // Cache page for 1 hour

export default async function Page() {
  let countries: Country[] = [];
  let errorOccurred = false;

  try {
    countries = await getAllCountries();
  } catch (error) {
    console.error("Home page mounting fetch failed", error);
    errorOccurred = true;
  }

  if (errorOccurred) {
    return (
      <div className="py-20">
        <ErrorMessage
          message="Serverdan ma'lumotlarni yuklab olishda xatolik yuz berdi. Iltimos, keyinroq qayta urinib ko'ring."
        />
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <section
        id="hero-section"
        className="relative py-12 md:py-16 text-center max-w-3xl mx-auto space-y-4"
      >
        {/* Decorative tag */}
        <div className="mx-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-zinc-900 border border-blue-200/50 dark:border-zinc-800 text-blue-600 dark:text-indigo-400 text-xs font-semibold tracking-wide uppercase">
          <Compass className="h-3.5 w-3.5 text-blue-500 animate-spin-slow" />
          {"Dunyo Ensiklopediyasi"}
        </div>

        <div className="space-y-3">
          <h1 className="font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight text-zinc-900 dark:text-zinc-50 leading-none">
            {"Dunyo Davlatlarini "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-indigo-400 dark:to-indigo-500 bg-clip-text text-transparent">
              {"Kashf Eting"}
            </span>
          </h1>
          <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-455 max-w-xl mx-auto leading-relaxed font-medium">
            {"Dunyo bo'ylab barcha davlatlar, ularning poytaxtlari, aholisi, hududlari va madaniy tafsilotlari haqidagi ma'lumotlarni oson va qulay qidiring."}
          </p>
        </div>
      </section>

      {/* Search, Filter, and Grid Explorer */}
      <Suspense fallback={<Loading />}>
        <CountriesExplorer initialCountries={countries} />
      </Suspense>
    </div>
  );
}
