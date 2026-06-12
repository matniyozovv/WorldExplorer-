export interface Flags {
  png: string;
  svg: string;
  alt?: string;
}

export interface Currency {
  name: string;
  symbol: string;
}

export type Currencies = Record<string, Currency>;

export type Languages = Record<string, string>;

export interface Name {
  common: string;
  official: string;
  nativeName?: Record<string, { official: string; common: string }>;
}

export interface Country {
  name: Name;
  cca3: string;
  cca2?: string;
  ccn3?: string;
  cioc?: string;
  status?: string;
  unMember?: boolean;
  currencies?: Currencies;
  idd?: { root: string; suffixes: string[] };
  capital?: string[];
  altSpellings?: string[];
  region: string;
  subregion?: string;
  languages?: Languages;
  translations?: Record<string, { official: string; common: string }>;
  latlng: number[];
  landlocked?: boolean;
  borders?: string[];
  area: number;
  demonyms?: Record<string, { f: string; m: string }>;
  flag?: string;
  flags: Flags;
  coatOfArms?: { png?: string; svg?: string };
  population: number;
  car?: { signs?: string[]; side: string };
  timezones: string[];
  continents: string[];
  flagsUrl?: string;
  tld?: string[];
}
