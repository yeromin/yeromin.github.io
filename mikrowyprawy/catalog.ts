import { language, type Language } from "../assets/i18n.ts";

import type { Catalog, CatalogPlace } from "./model.ts";
import polishLabels from "./data/labels.pl.json";

const ukrainianLabels: Record<string, string> = {
  "Animals & farms": "Тварини й ферми",
  "Architecture & city walk": "Архітектура й міські прогулянки",
  "Art & exhibitions": "Мистецтво й виставки",
  "Beach & water": "Пляжі й водойми",
  "Castle, palace & heritage": "Замки, палаци й спадщина",
  "Events & festivals": "Події й фестивалі",
  "Family play": "Сімейні розваги",
  "Food & drink": "Їжа й напої",
  "Gardens & flowers": "Сади й квіти",
  "Hands-on workshops": "Майстер-класи",
  "Historic site & ruins": "Історичні місця й руїни",
  "Kayaking": "Каякінг",
  "Markets & vintage": "Ринки й вінтаж",
  "Museum & history": "Музеї й історія",
  "Nature walk & hiking": "Прогулянки на природі й походи",
  "Park & playground": "Парки й дитячі майданчики",
  "Pools & water parks": "Басейни й аквапарки",
  "Scenic transport": "Мальовничі поїздки",
  "Science & discovery": "Наука й відкриття",
  "Seasonal farm": "Сезонні ферми",
  "Shopping & vintage": "Покупки й вінтаж",
  "Sport & adventure": "Спорт і пригоди",
  "Stay & accommodation": "Житло й ночівля",
  "Theatre & performances": "Театр і вистави",
  "Theme & adventure park": "Тематичні парки й парки пригод",
  "Viewpoint": "Оглядові майданчики",
  "Wellness": "Відпочинок і оздоровлення",
  "Outdoor": "Просто неба",
  "Indoor": "У приміщенні",
  "Mixed": "Змішано",
  "Access unverified": "Доступ не перевірено",
  "Open to visitors": "Відкрито для відвідувачів",
  "Seasonal / check dates": "Сезонно, уточніть дати",
  "Exterior / public route": "Огляд зовні або відкритий маршрут",
  "Open by booking / schedule": "За бронюванням або розкладом",
  "Historical event": "Подія вже минула",
  "Restricted or historical": "Обмежений доступ або історичне місце",
  "Check event access": "Уточніть умови відвідування події",
  "Temporarily closed": "Тимчасово зачинено",
  "Across Warsaw": "У різних районах Варшави",
  "Close to Warsaw": "Поблизу Варшави",
  "Inner Warsaw": "Центральна частина Варшави",
  "International": "За межами Польщі",
  "Kampinos": "Кампінос",
  "Kraków": "Краків",
  "Liwiec / Bug": "Лівець / Буг",
  "Longer trip": "Дальша поїздка",
  "Mazovia day trip": "Одноденна поїздка Мазовією",
  "Otwock area": "Околиці Отвоцька",
  "Piaseczno / Konstancin": "Пясечно / Констанцин",
  "Podlaskie": "Підляське воєводство",
  "Regional Poland": "Регіони Польщі",
  "Warsaw": "Варшава",
  "Warsaw & close suburbs": "Варшава й передмістя",
  "West of Warsaw": "На захід від Варшави",
  "Wkra / Modlin": "Вкра / Модлін",
  "Zegrze / Narew": "Зеґже / Нарев",
  "Łódź area": "Околиці Лодзі",
  "Świętokrzyskie / Radom": "Свентокшиське воєводство / Радом",
  "Żyrardów": "Жирардув",
  "All ages": "Для будь-якого віку",
  "Adults": "Для дорослих",
  "Teens & adults": "Для підлітків і дорослих",
};

type Copy = Record<string, string>;
type TranslationLanguage = Exclude<Language, "en">;
const labels: Record<TranslationLanguage, Copy> = { uk: ukrainianLabels, pl: polishLabels };
const copies: Partial<Record<TranslationLanguage, Copy>> = {};
const copyRequests: Partial<Record<TranslationLanguage, Promise<Copy>>> = {};

export async function fetchData<T>(path: string): Promise<T> {
  const response = await fetch(`/mikrowyprawy/data/${path}`, { cache: "no-cache" });
  if (!response.ok) throw new Error(`Unable to load ${path}`);
  return response.json();
}

export function loadCatalog() {
  return fetchData<Catalog>("catalog.json");
}

export async function loadCatalogTranslation() {
  const selected = language;
  if (selected === "en" || copies[selected]) return;
  try {
    copyRequests[selected] ??= fetchData<Copy>(`catalog.${selected}.json`);
    copies[selected] = await copyRequests[selected];
  } catch (error) {
    delete copyRequests[selected];
    console.warn(error);
  }
}

export function catalogLabel(text: string) {
  return language === "en" ? text : labels[language][text] ?? text;
}

export function catalogCopy(text: string) {
  return language === "en" ? text : copies[language]?.[text] ?? text;
}

export function ageLabel(place: CatalogPlace) {
  if (language === "en") return place.ages;
  if (place.maxAge !== null) {
    return language === "uk" ? `${place.minAge}–${place.maxAge} років` : `${place.minAge}–${place.maxAge} lat`;
  }
  if (place.ages.endsWith("+ & adults")) {
    return language === "uk" ? `Від ${place.minAge} років` : `Od ${place.minAge} lat`;
  }
  return catalogLabel(place.ages);
}

export function normalize(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("ł", "l").trim();
}

export function externalLink(label: string, url: string, className?: string) {
  const link = document.createElement("a");
  link.textContent = label;
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener";
  if (className) link.className = className;
  return link;
}
