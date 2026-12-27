import { fetchData, normalize } from "./catalog.ts";
import { language, t, type Language } from "../assets/i18n.ts";

import type { Pin } from "./model.ts";

const countryNames = {
  en: new Intl.DisplayNames("en", { type: "region", fallback: "none" }),
  pl: new Intl.DisplayNames("pl", { type: "region", fallback: "none" }),
  uk: new Intl.DisplayNames("uk", { type: "region", fallback: "none" }),
};

type CityRow = [name: string, country: string, region: string, latitude: number, longitude: number, aliases?: string[]];

export interface City {
  name: string;
  label: string;
  displayLabel: string;
  pin: Pin;
}
const ukrainianNames: Record<string, Record<string, string>> = {
  PL: {
    "Białystok": "Білосток", "Bydgoszcz": "Бидгощ", "Częstochowa": "Ченстохова",
    "Gdańsk": "Гданськ", "Gdynia": "Гдиня", "Katowice": "Катовіце", "Kielce": "Кельці",
    "Kraków": "Краків", "Lublin": "Люблін", "Łódź": "Лодзь", "Otwock": "Отвоцьк",
    "Piaseczno": "Пясечно", "Poznań": "Познань", "Pruszków": "Прушкув", "Płock": "Плоцьк",
    "Puławy": "Пулави", "Radom": "Радом", "Rzeszów": "Ряшів", "Siedlce": "Седльці",
    "Szczecin": "Щецин", "Toruń": "Торунь", "Warszawa": "Варшава", "Wrocław": "Вроцлав",
    "Zakopane": "Закопане", "Żyrardów": "Жирардув",
  },
  AT: { Vienna: "Відень" },
  BY: { Minsk: "Мінськ" },
  CZ: { Prague: "Прага" },
  DE: { Berlin: "Берлін" },
  FR: { Paris: "Париж" },
  GB: { London: "Лондон" },
  GR: { Athens: "Афіни" },
  HU: { Budapest: "Будапешт" },
  IT: { Rome: "Рим" },
  LT: { Vilnius: "Вільнюс" },
  SK: { Bratislava: "Братислава" },
  UA: { Kyiv: "Київ", Lviv: "Львів", Odesa: "Одеса", Kharkiv: "Харків", Dnipro: "Дніпро" },
};

let cityData: Promise<CityRow[]> | undefined;

function cityKey(value: string) {
  return normalize(value).replace(/[^\p{L}\p{N}]/gu, "");
}

function loadCities() {
  cityData ??= fetchData<CityRow[]>("cities.json").catch(error => {
    cityData = undefined;
    throw error;
  });
  return cityData;
}

export async function findCities(query: string): Promise<City[]> {
  const [searchName, ...qualifiers] = query.split(",").map(cityKey);
  if (!searchName) return [];

  const matches: City[] = [];
  for (const [name, code, region, lat, lon, aliases = []] of await loadCities()) {
    const ukrainianName = ukrainianNames[code]?.[name];
    if (![name, ukrainianName, ...aliases].some(alias => alias && cityKey(alias) === searchName)) continue;

    const country = countryName(code, "en") ?? code;
    const localizedCountries = Object.keys(countryNames).map(locale => countryName(code, locale as Language) ?? code);
    const areaKeys = [region, code, ...localizedCountries].flatMap(value => value.split(",")).map(cityKey);
    if (!qualifiers.every(qualifier => !qualifier || areaKeys.includes(qualifier))) continue;

    const label = [name, region, country].filter(Boolean).join(", ");
    const displayName = language === "uk" ? ukrainianName ?? name : name;
    const displayLabel = [displayName, region, countryName(code, language) ?? code].filter(Boolean).join(", ");
    matches.push({ name, label, displayLabel, pin: [lat, lon] });
  }
  return matches;
}

export function cityNameForDisplay(city: string, name: string) {
  if (language !== "uk") return name;
  const country = city.split(", ").at(-1);
  for (const [code, names] of Object.entries(ukrainianNames)) {
    if (countryName(code, "en") === country) return names[name] ?? name;
  }
  return name;
}

export function countryName(code: string | undefined, locale: Language) {
  if (!code || !/^[A-Z]{2}$/u.test(code)) return undefined;
  return countryNames[locale].of(code);
}

export function countryLabel(code: string | undefined) {
  return countryName(code, language) ?? t("unavailable");
}
