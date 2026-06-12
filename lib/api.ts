import { Country } from "@/types";

const BASE_URL = "https://restcountries.com/v3.1";

// Rich static fallback database of major countries including all necessary attributes.
// This ensures 100% uptime and offline friendliness even if all external APIs are blocked.
export const STATIC_FALLBACK_COUNTRIES: Country[] = [
  {
    name: { common: "O'zbekiston", official: "O'zbekiston Respublikasi" },
    cca3: "UZB",
    cca2: "UZ",
    region: "Asia",
    subregion: "Central Asia",
    capital: ["Toshkent"],
    population: 36000000,
    area: 448978,
    flags: { png: "https://flagcdn.com/w320/uz.png", svg: "https://flagcdn.com/w2560/uz.svg", alt: "The flag of Uzbekistan" },
    languages: { uzb: "Uzbek" },
    currencies: { UZS: { name: "Uzbekistani so'm", symbol: "so'm" } },
    timezones: ["UTC+05:00"],
    continents: ["Asia"],
    latlng: [41, 64],
    borders: ["AFG", "KAZ", "KGZ", "TJK", "TKM"]
  },
  {
    name: { common: "United States", official: "United States of America" },
    cca3: "USA",
    cca2: "US",
    region: "Americas",
    subregion: "North America",
    capital: ["Washington, D.C."],
    population: 331002651,
    area: 9372610,
    flags: { png: "https://flagcdn.com/w320/us.png", svg: "https://flagcdn.com/w2560/us.svg", alt: "The flag of United States" },
    languages: { eng: "English" },
    currencies: { USD: { name: "United States dollar", symbol: "$" } },
    timezones: ["UTC-05:00"],
    continents: ["North America"],
    latlng: [38, -97],
    borders: ["CAN", "MEX"]
  },
  {
    name: { common: "United Kingdom", official: "United Kingdom of Great Britain and Northern Ireland" },
    cca3: "GBR",
    cca2: "GB",
    region: "Europe",
    subregion: "Western Europe",
    capital: ["London"],
    population: 67215930,
    area: 242900,
    flags: { png: "https://flagcdn.com/w320/gb.png", svg: "https://flagcdn.com/w2560/gb.svg", alt: "The flag of United Kingdom" },
    languages: { eng: "English" },
    currencies: { GBP: { name: "British pound", symbol: "£" } },
    timezones: ["UTC+00:00"],
    continents: ["Europe"],
    latlng: [54, -2],
    borders: ["IRL"]
  },
  {
    name: { common: "Germany", official: "Federal Republic of Germany" },
    cca3: "DEU",
    cca2: "DE",
    region: "Europe",
    subregion: "Western Europe",
    capital: ["Berlin"],
    population: 83166711,
    area: 357114,
    flags: { png: "https://flagcdn.com/w320/de.png", svg: "https://flagcdn.com/w2560/de.svg", alt: "The flag of Germany" },
    languages: { deu: "German" },
    currencies: { EUR: { name: "Euro", symbol: "€" } },
    timezones: ["UTC+01:00"],
    continents: ["Europe"],
    latlng: [51, 9],
    borders: ["AUT", "BEL", "CHE", "CZE", "DNK", "FRA", "LUX", "NLD", "POL"]
  },
  {
    name: { common: "Japan", official: "Japan" },
    cca3: "JPN",
    cca2: "JP",
    region: "Asia",
    subregion: "Eastern Asia",
    capital: ["Tokyo"],
    population: 126264931,
    area: 377930,
    flags: { png: "https://flagcdn.com/w320/jp.png", svg: "https://flagcdn.com/w2560/jp.svg", alt: "The flag of Japan" },
    languages: { jpn: "Japanese" },
    currencies: { JPY: { name: "Japanese yen", symbol: "¥" } },
    timezones: ["UTC+09:00"],
    continents: ["Asia"],
    latlng: [36, 138],
    borders: []
  },
  {
    name: { common: "Turkey", official: "Republic of Turkey" },
    cca3: "TUR",
    cca2: "TR",
    region: "Asia",
    subregion: "Western Asia",
    capital: ["Ankara"],
    population: 84339067,
    area: 783562,
    flags: { png: "https://flagcdn.com/w320/tr.png", svg: "https://flagcdn.com/w2560/tr.svg", alt: "The flag of Turkey" },
    languages: { tur: "Turkish" },
    currencies: { TRY: { name: "Turkish lira", symbol: "₺" } },
    timezones: ["UTC+03:00"],
    continents: ["Asia", "Europe"],
    latlng: [39, 35],
    borders: ["ARM", "AZE", "BGR", "GEO", "GRC", "IRN", "IRQ", "SYR"]
  },
  {
    name: { common: "France", official: "French Republic" },
    cca3: "FRA",
    cca2: "FR",
    region: "Europe",
    subregion: "Western Europe",
    capital: ["Paris"],
    population: 67391582,
    area: 551695,
    flags: { png: "https://flagcdn.com/w320/fr.png", svg: "https://flagcdn.com/w2560/fr.svg", alt: "The flag of France" },
    languages: { fra: "French" },
    currencies: { EUR: { name: "Euro", symbol: "€" } },
    timezones: ["UTC+01:00"],
    continents: ["Europe"],
    latlng: [46, 2],
    borders: ["AND", "BEL", "CHE", "DEU", "ITA", "LUX", "MCCO", "ESP"]
  },
  {
    name: { common: "Canada", official: "Canada" },
    cca3: "CAN",
    cca2: "CA",
    region: "Americas",
    subregion: "North America",
    capital: ["Ottawa"],
    population: 38005238,
    area: 9984670,
    flags: { png: "https://flagcdn.com/w320/ca.png", svg: "https://flagcdn.com/w2560/ca.svg", alt: "The flag of Canada" },
    languages: { eng: "English", fra: "French" },
    currencies: { CAD: { name: "Canadian dollar", symbol: "$" } },
    timezones: ["UTC-05:00"],
    continents: ["North America"],
    latlng: [60, -95],
    borders: ["USA"]
  },
  {
    name: { common: "China", official: "People's Republic of China" },
    cca3: "CHN",
    cca2: "CN",
    region: "Asia",
    subregion: "Eastern Asia",
    capital: ["Beijing"],
    population: 1402112000,
    area: 9706961,
    flags: { png: "https://flagcdn.com/w320/cn.png", svg: "https://flagcdn.com/w2560/cn.svg", alt: "The flag of China" },
    languages: { zho: "Chinese" },
    currencies: { CNY: { name: "Renminbi", symbol: "¥" } },
    timezones: ["UTC+08:00"],
    continents: ["Asia"],
    latlng: [35, 105],
    borders: ["AFG", "BTN", "MMR", "HKG", "IND", "KAZ", "KGZ", "LAO", "MAC", "MNG", "NPL", "PRK", "PAK", "RUS", "TJK", "VNM"]
  },
  {
    name: { common: "Australia", official: "Commonwealth of Australia" },
    cca3: "AUS",
    cca2: "AU",
    region: "Oceania",
    subregion: "Australia and New Zealand",
    capital: ["Canberra"],
    population: 25687041,
    area: 7692024,
    flags: { png: "https://flagcdn.com/w320/au.png", svg: "https://flagcdn.com/w2560/au.svg", alt: "The flag of Australia" },
    languages: { eng: "English" },
    currencies: { AUD: { name: "Australian dollar", symbol: "$" } },
    timezones: ["UTC+10:00"],
    continents: ["Oceania"],
    latlng: [-27, 133],
    borders: []
  },
  {
    name: { common: "Brazil", official: "Federative Republic of Brazil" },
    cca3: "BRA",
    cca2: "BR",
    region: "Americas",
    subregion: "South America",
    capital: ["Brasília"],
    population: 212559409,
    area: 8515767,
    flags: { png: "https://flagcdn.com/w320/br.png", svg: "https://flagcdn.com/w2560/br.svg", alt: "The flag of Brazil" },
    languages: { por: "Portuguese" },
    currencies: { BRL: { name: "Brazilian real", symbol: "R$" } },
    timezones: ["UTC-03:00"],
    continents: ["South America"],
    latlng: [-10, -55],
    borders: ["ARG", "BOL", "COL", "GUF", "GUY", "PRY", "PER", "SUR", "URY", "VEN"]
  },
  {
    name: { common: "South Korea", official: "Republic of Korea" },
    cca3: "KOR",
    cca2: "KR",
    region: "Asia",
    subregion: "Eastern Asia",
    capital: ["Seoul"],
    population: 51780579,
    area: 100210,
    flags: { png: "https://flagcdn.com/w320/kr.png", svg: "https://flagcdn.com/w2560/kr.svg", alt: "The flag of South Korea" },
    languages: { kor: "Korean" },
    currencies: { KRW: { name: "South Korean won", symbol: "₩" } },
    timezones: ["UTC+09:00"],
    continents: ["Asia"],
    latlng: [37, 127.5],
    borders: ["PRK"]
  },
  {
    name: { common: "India", official: "Republic of India" },
    cca3: "IND",
    cca2: "IN",
    region: "Asia",
    subregion: "Southern Asia",
    capital: ["New Delhi"],
    population: 1380004385,
    area: 3287590,
    flags: { png: "https://flagcdn.com/w320/in.png", svg: "https://flagcdn.com/w2560/in.svg", alt: "The flag of India" },
    languages: { eng: "English", hin: "Hindi" },
    currencies: { INR: { name: "Indian rupee", symbol: "₹" } },
    timezones: ["UTC+05:30"],
    continents: ["Asia"],
    latlng: [20, 77],
    borders: ["BGD", "BTN", "MMR", "CHN", "NPL", "PAK"]
  },
  {
    name: { common: "Spain", official: "Kingdom of Spain" },
    cca3: "ESP",
    cca2: "ES",
    region: "Europe",
    subregion: "Southern Europe",
    capital: ["Madrid"],
    population: 47351543,
    area: 505992,
    flags: { png: "https://flagcdn.com/w320/es.png", svg: "https://flagcdn.com/w2560/es.svg", alt: "The flag of Spain" },
    languages: { spa: "Spanish" },
    currencies: { EUR: { name: "Euro", symbol: "€" } },
    timezones: ["UTC+01:00"],
    continents: ["Europe"],
    latlng: [40, -4],
    borders: ["AND", "FRA", "GIB", "PRT", "MAR"]
  },
  {
    name: { common: "Italy", official: "Italian Republic" },
    cca3: "ITA",
    cca2: "IT",
    region: "Europe",
    subregion: "Southern Europe",
    capital: ["Rome"],
    population: 59554023,
    area: 301336,
    flags: { png: "https://flagcdn.com/w320/it.png", svg: "https://flagcdn.com/w2560/it.svg", alt: "The flag of Italy" },
    languages: { ita: "Italian" },
    currencies: { EUR: { name: "Euro", symbol: "€" } },
    timezones: ["UTC+01:00"],
    continents: ["Europe"],
    latlng: [42.83, 12.83],
    borders: ["AUT", "FRA", "SMR", "CHE", "VAT"]
  },
  {
    name: { common: "Egypt", official: "Arab Republic of Egypt" },
    cca3: "EGY",
    cca2: "EG",
    region: "Africa",
    subregion: "Northern Africa",
    capital: ["Cairo"],
    population: 102334403,
    area: 1002450,
    flags: { png: "https://flagcdn.com/w320/eg.png", svg: "https://flagcdn.com/w2560/eg.svg", alt: "The flag of Egypt" },
    languages: { ara: "Arabic" },
    currencies: { EGP: { name: "Egyptian pound", symbol: "E£" } },
    timezones: ["UTC+02:00"],
    continents: ["Africa"],
    latlng: [27, 30],
    borders: ["ISR", "LBY", "SDN"]
  },
  {
    name: { common: "Russia", official: "Russian Federation" },
    cca3: "RUS",
    cca2: "RU",
    region: "Europe",
    subregion: "Eastern Europe",
    capital: ["Moscow"],
    population: 145934462,
    area: 17098242,
    flags: { png: "https://flagcdn.com/w320/ru.png", svg: "https://flagcdn.com/w2560/ru.svg", alt: "The flag of Russia" },
    languages: { rus: "Russian" },
    currencies: { RUB: { name: "Russian ruble", symbol: "₽" } },
    timezones: ["UTC+03:00"],
    continents: ["Europe", "Asia"],
    latlng: [60, 100],
    borders: ["AZE", "BLR", "CHN", "EST", "FIN", "GEO", "KAZ", "PRK", "LVA", "LTU", "MNG", "NOR", "POL", "UKR"]
  },
  {
    name: { common: "South Africa", official: "Republic of South Africa" },
    cca3: "ZAF",
    cca2: "ZA",
    region: "Africa",
    subregion: "Southern Africa",
    capital: ["Pretoria"],
    population: 59308690,
    area: 1221037,
    flags: { png: "https://flagcdn.com/w320/za.png", svg: "https://flagcdn.com/w2560/za.svg", alt: "The flag of South Africa" },
    languages: { eng: "English", afr: "Afrikaans", zul: "Zulu" },
    currencies: { ZAR: { name: "South African rand", symbol: "R" } },
    timezones: ["UTC+02:00"],
    continents: ["Africa"],
    latlng: [-29, 24],
    borders: ["BWA", "LSO", "MOZ", "NAM", "SZL", "ZWE"]
  },
  {
    name: { common: "Kazakhstan", official: "Republic of Kazakhstan" },
    cca3: "KAZ",
    cca2: "KZ",
    region: "Asia",
    subregion: "Central Asia",
    capital: ["Astana"],
    population: 18754440,
    area: 2724900,
    flags: { png: "https://flagcdn.com/w320/kz.png", svg: "https://flagcdn.com/w2560/kz.svg", alt: "The flag of Kazakhstan" },
    languages: { kaz: "Kazakh", rus: "Russian" },
    currencies: { KZT: { name: "Kazakhstani tenge", symbol: "₸" } },
    timezones: ["UTC+05:00"],
    continents: ["Asia"],
    latlng: [48, 68],
    borders: ["CHN", "KGZ", "RUS", "TJK", "TKM", "UZB"]
  },
  {
    name: { common: "Sarmaya / Saudi Arabia", official: "Kingdom of Saudi Arabia" },
    cca3: "SAU",
    cca2: "SA",
    region: "Asia",
    subregion: "Western Asia",
    capital: ["Riyadh"],
    population: 34813867,
    area: 2149690,
    flags: { png: "https://flagcdn.com/w320/sa.png", svg: "https://flagcdn.com/w2560/sa.svg", alt: "The flag of Saudi Arabia" },
    languages: { ara: "Arabic" },
    currencies: { SAR: { name: "Saudi riyal", symbol: "r" } },
    timezones: ["UTC+03:00"],
    continents: ["Asia"],
    latlng: [25, 45],
    borders: ["IRQ", "JOR", "KWT", "OMN", "QAT", "ARE", "YEM"]
  },
  {
    name: { common: "Switzerland", official: "Swiss Confederation" },
    cca3: "CHE",
    cca2: "CH",
    region: "Europe",
    subregion: "Western Europe",
    capital: ["Bern"],
    population: 8636896,
    area: 41285,
    flags: { png: "https://flagcdn.com/w320/ch.png", svg: "https://flagcdn.com/w2560/ch.svg", alt: "The flag of Switzerland" },
    languages: { deu: "German", fra: "French", ita: "Italian", roh: "Romansh" },
    currencies: { CHF: { name: "Swiss franc", symbol: "Fr." } },
    timezones: ["UTC+01:00"],
    continents: ["Europe"],
    latlng: [47, 8],
    borders: ["AUT", "FRA", "ITA", "LIE", "DEU"]
  },
  {
    name: { common: "Argentina", official: "Argentine Republic" },
    cca3: "ARG",
    cca2: "AR",
    region: "Americas",
    subregion: "South America",
    capital: ["Buenos Aires"],
    population: 45195777,
    area: 2780400,
    flags: { png: "https://flagcdn.com/w320/ar.png", svg: "https://flagcdn.com/w2560/ar.svg", alt: "The flag of Argentina" },
    languages: { spa: "Spanish" },
    currencies: { ARS: { name: "Argentine peso", symbol: "$" } },
    timezones: ["UTC-03:00"],
    continents: ["South America"],
    latlng: [-34, -64],
    borders: ["BOL", "BRA", "CHL", "PRY", "URY"]
  },
  {
    name: { common: "Mexico", official: "United Mexican States" },
    cca3: "MEX",
    cca2: "MX",
    region: "Americas",
    subregion: "North America",
    capital: ["Mexico City"],
    population: 128932753,
    area: 1964375,
    flags: { png: "https://flagcdn.com/w320/mx.png", svg: "https://flagcdn.com/w2560/mx.svg", alt: "The flag of Mexico" },
    languages: { spa: "Spanish" },
    currencies: { MXN: { name: "Mexican peso", symbol: "$" } },
    timezones: ["UTC-06:00"],
    continents: ["North America"],
    latlng: [23, -102],
    borders: ["BLZ", "GTM", "USA"]
  },
  {
    name: { common: "Spain", official: "Kingdom of Spain" },
    cca3: "ESP",
    cca2: "ES",
    region: "Europe",
    subregion: "Southern Europe",
    capital: ["Madrid"],
    population: 47351543,
    area: 505992,
    flags: { png: "https://flagcdn.com/w320/es.png", svg: "https://flagcdn.com/w2560/es.svg", alt: "The flag of Spain" },
    languages: { spa: "Spanish" },
    currencies: { EUR: { name: "Euro", symbol: "€" } },
    timezones: ["UTC+01:00"],
    continents: ["Europe"],
    latlng: [40, -4],
    borders: ["AND", "FRA", "GIB", "PRT", "MAR"]
  },
  {
    name: { common: "United Arab Emirates", official: "United Arab Emirates" },
    cca3: "ARE",
    cca2: "AE",
    region: "Asia",
    subregion: "Western Asia",
    capital: ["Abu Dhabi"],
    population: 9890400,
    area: 83600,
    flags: { png: "https://flagcdn.com/w320/ae.png", svg: "https://flagcdn.com/w2560/ae.svg", alt: "The flag of United Arab Emirates" },
    languages: { ara: "Arabic" },
    currencies: { AED: { name: "United Arab Emirates dirham", symbol: "د.إ" } },
    timezones: ["UTC+04:00"],
    continents: ["Asia"],
    latlng: [24, 54],
    borders: ["OMN", "SAU"]
  }
];

const HEADERS = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  "Accept": "application/json"
};

// Global in-memory cache to prevent redundant and slow API calls
let countriesCache: Country[] | null = null;
let populationCache: Record<string, number> | null = null;

const POPULATION_OVERRIDES: Record<string, number> = {
  "åland islands": 30000,
  "aland islands": 30000,
  "french southern and antarctic lands": 150,
  "saint barthélemy": 10000,
  "saint barthelemy": 10000,
  "cape verde": 560000,
  "cabo verde": 560000,
  "curaçao": 155000,
  "guernsey": 63000,
  "isle of man": 85000,
  "jersey": 103000,
  "kosovo": 1800000,
  "macau": 680000,
  "macao": 680000,
  "saint martin": 38000,
  "reunion": 860000,
  "réunion": 860000,
  "são tomé and príncipe": 220000,
  "sao tome and principe": 220000,
  "sint maarten": 43000,
  "timor-leste": 1300000,
  "east timor": 1300000,
  "türkiye": 85000000,
  "turkey": 85000000,
  "taiwan": 23800000,
  "british virgin islands": 30000,
  "uzbekistan": 36000000,
  "o'zbekiston": 36000000
};

async function getPopulations(): Promise<Record<string, number>> {
  if (populationCache) return populationCache;
  const popMap: Record<string, number> = {};
  try {
    const res = await fetch("https://raw.githubusercontent.com/samayo/country-json/master/src/country-by-population.json", {
      next: { revalidate: 3600 }
    });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data)) {
        data.forEach((item: any) => {
          if (item && item.country && typeof item.population !== "undefined") {
            const key = item.country.toLowerCase();
            popMap[key] = Number(item.population);
          }
        });
      }
    }
  } catch (e) {
    console.error("Failed to load population database, using fallback overrides:", e);
  }
  populationCache = popMap;
  return populationCache;
}

function mapMledozeToCountry(c: any, popMap: Record<string, number>): Country {
  const cca2 = c.cca2 || "";
  const common = c.name?.common || "Unknown";
  const official = c.name?.official || "";
  const commonKey = common.toLowerCase();
  const officialKey = official.toLowerCase();
  
  let population = typeof c.population === "number" ? c.population : 0;
  if (population === 0) {
    if (POPULATION_OVERRIDES[commonKey]) {
      population = POPULATION_OVERRIDES[commonKey];
    } else if (POPULATION_OVERRIDES[officialKey]) {
      population = POPULATION_OVERRIDES[officialKey];
    } else if (popMap[commonKey]) {
      population = popMap[commonKey];
    } else if (popMap[officialKey]) {
      population = popMap[officialKey];
    } else {
      const found = Object.keys(popMap).find(k => commonKey.includes(k) || k.includes(commonKey));
      if (found) {
        population = popMap[found];
      }
    }
  }

  return {
    name: {
      common: common,
      official: official || common,
      nativeName: c.name?.native || undefined
    },
    cca3: c.cca3 || c.cca2 || "UNK",
    cca2: cca2,
    ccn3: c.ccn3,
    cioc: c.cioc,
    status: c.status,
    unMember: c.unMember,
    currencies: c.currencies || undefined,
    capital: Array.isArray(c.capital) ? c.capital : (c.capital ? [c.capital] : []),
    region: c.region || "",
    subregion: c.subregion || "",
    languages: c.languages || undefined,
    latlng: Array.isArray(c.latlng) ? c.latlng : [0, 0],
    borders: Array.isArray(c.borders) ? c.borders : [],
    area: typeof c.area === 'number' ? c.area : 0,
    flags: {
      png: `https://flagcdn.com/w320/${cca2.toLowerCase()}.png`,
      svg: `https://flagcdn.com/${cca2.toLowerCase()}.svg`,
      alt: `Flag of ${common}`
    },
    population: population,
    timezones: Array.isArray(c.timezones) ? c.timezones : (c.callingCodes ? c.callingCodes.map((cc: string) => `UTC${cc}`) : ["UTC"]),
    continents: Array.isArray(c.continents) ? c.continents : (c.region ? [c.region] : ["Earth"]),
    tld: Array.isArray(c.tld) ? c.tld : []
  } as Country;
}

export async function getAllCountries(): Promise<Country[]> {
  // Return cached copy if available
  if (countriesCache && countriesCache.length > 0) {
    return countriesCache;
  }

  const popMap = await getPopulations();

  const sources = [
    "https://raw.githubusercontent.com/mledoze/countries/master/dist/countries.json",
    "https://restcountries.com/v3.1/all"
  ];

  for (const url of sources) {
    try {
      console.log(`getAllCountries fetching: ${url}`);
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6500); // 6.5s timeout

      const res = await fetch(url, {
        headers: HEADERS,
        next: { revalidate: 3600 },
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();
        if (data && data.success === false) {
          console.warn(`Source ${url} returned a deprecated/failure JSON layout.`);
          continue;
        }

        if (Array.isArray(data) && data.length > 50) {
          // Detect if the array requires mapping/normalizing (e.g. mledoze shape)
          const needsMapping = data.some(item => !item.flags || !item.flags.png);
          
          const mappedList: Country[] = needsMapping
            ? data.map(item => mapMledozeToCountry(item, popMap))
            : data.map(c => ({
                ...c,
                cca3: c.cca3 || c.cca2 || "UNK",
                name: {
                  common: c.name?.common || "Unknown",
                  official: c.name?.official || "Unknown"
                },
                flags: {
                  png: c.flags?.png || `https://flagcdn.com/w320/${(c.cca2 || "us").toLowerCase()}.png`,
                  svg: c.flags?.svg || `https://flagcdn.com/${(c.cca2 || "us").toLowerCase()}.svg`,
                  alt: c.flags?.alt || ""
                }
              }));

          // Sort alphabetically by common name
          countriesCache = [...mappedList].sort((a, b) => {
            const nameA = (a.name?.common || "").toLowerCase();
            const nameB = (b.name?.common || "").toLowerCase();
            return nameA.localeCompare(nameB);
          });

          console.log(`Successfully parsed & cached ${countriesCache.length} countries from ${url}`);
          return countriesCache;
        }
      }
    } catch (e) {
      console.error(`Fetch from ${url} failed:`, e);
    }
  }

  // If both dynamic fetch attempts fail, return our rich fallback dataset!
  console.log("Serving local static fallback database (25 major countries)");
  countriesCache = [...STATIC_FALLBACK_COUNTRIES].sort((a, b) => {
    const nameA = a.name.common.toLowerCase();
    const nameB = b.name.common.toLowerCase();
    return nameA.localeCompare(nameB);
  });

  return countriesCache;
}

export async function getCountryByCode(code: string): Promise<Country | null> {
  if (!code) return null;
  const upperCode = code.toUpperCase();

  // Try searching in the cached/full country list first (extremely fast & prevents making secondary slow API calls!)
  try {
    const all = await getAllCountries();
    const found = all.find(c => c && c.cca3 && (c.cca3.toUpperCase() === upperCode || c.cca2?.toUpperCase() === upperCode));
    if (found) {
      return found;
    }
  } catch (err) {
    console.warn("Failed scanning fallback for country code lookup:", err);
  }

  // Backup remote lookup just in case
  try {
    const res = await fetch(`${BASE_URL}/alpha/${upperCode}`, {
      headers: HEADERS,
      next: { revalidate: 3600 },
    });

    if (res.ok) {
      const data = await res.json();
      // Safeguard against API deprecation response format
      if (data && data.success === false) {
        console.warn(`getCountryByCode remote lookup for ${code} served deprecated JSON failure.`);
        return null;
      }
      if (Array.isArray(data) && data.length > 0) {
        return data[0];
      }
      if (data && typeof data === "object" && data.name) {
        return data;
      }
      return null;
    }
  } catch (error) {
    console.error(`Error in getCountryByCode (${code}):`, error);
  }

  // If both fail, search inside static list
  return STATIC_FALLBACK_COUNTRIES.find(c => c.cca3 === upperCode) || null;
}

export async function searchCountries(name: string): Promise<Country[]> {
  const searchTerm = name.trim().toLowerCase();
  if (!searchTerm) return [];

  try {
    const all = await getAllCountries();
    return all.filter(c => 
      c.name.common.toLowerCase().includes(searchTerm) || 
      c.name.official.toLowerCase().includes(searchTerm) ||
      (c.capital && c.capital.some(cap => cap.toLowerCase().includes(searchTerm))) ||
      c.cca3.toLowerCase() === searchTerm
    ).sort((a, b) => a.name.common.localeCompare(b.name.common));
  } catch (error) {
    console.error("Local search failed:", error);
    return [];
  }
}
