type Message = string | readonly string[] | ((value: string) => string);

const messages = {
  tripHeading: ["Day trips from Warsaw", "Одноденні поїздки з Варшави"],
  roadTravel: ["Travel time", "Час у дорозі"],
  visitTime: ["Time on site", "Час на місці"],
  planRoute: ["Plan your route", "Прокласти маршрут"],
  cardDistance: [distance => `${distance} as the crow flies`, distance => `${distance} по прямій`],
  noscriptTrips: ["Enable JavaScript to search and filter the guide.", "Увімкніть JavaScript для пошуку й фільтрування."],
  noscriptPosts: ["Enable JavaScript to search the post index.", "Увімкніть JavaScript для пошуку дописів."],

  language: ["Language", "Мова"],
  skip: ["Skip to content", "Перейти до вмісту"],
  navigation: ["Main navigation", "Головна навігація"],
  siteHome: ["yeromin home", "Головна сторінка yeromin"],
  home: ["Home", "Головна"],
  trips: ["Trips", "Подорожі"],
  sunset: ["Sunset", "Захід сонця"],
  homeTitle: ["Warsaw projects · yeromin", "Варшавські проєкти · yeromin"],
  homeMeta: ["Explore day trips from Warsaw and track sunrise, sunset, and twilight.", "Знаходьте ідеї для одноденних поїздок із Варшави та дізнавайтеся час сходу й заходу сонця."],
  homeHeading: ["Warsaw projects", "Варшавські проєкти"],
  homeIntro: ["Find a day trip near Warsaw or see when the sun sets.", "Знайдіть ідею для поїздки поблизу Варшави або дізнайтеся, коли зайде сонце."],
  tripProject: ["Find places to visit by activity, age, and distance.", "Шукайте цікаві місця за видом занять, віком і відстанню."],
  sunsetProjectTitle: ["Warsaw sunset tracker", "Схід і захід сонця у Варшаві"],
  sunsetProject: ["Live countdowns to dawn and sunset.", "Зворотний відлік до світанку й заходу сонця."],
  tripMeta: ["Find trips from Warsaw by visitor access, activity, age, and distance. Includes recommendations from Mikrowyprawy z Warszawy and Amazing Poland Trip.", "Ідеї для поїздок із Варшави з фільтрами за доступністю, видом занять, віком і відстанню. Рекомендації від Mikrowyprawy z Warszawy та Amazing Poland Trip."],
  tripIntro: ["A day-trip guide inspired by", "Ідеї для одноденних поїздок від"],
  findTrip: ["Find a trip", "Знайти місце для поїздки"],
  placesToShow: ["Places to show", "Які місця показувати"],
  verified: ["Verified access", "Доступ перевірено"],
  allPlaces: ["All places", "Усі місця"],
  polandOnly: ["Poland only", "Лише Польща"],
  from: ["From", "Звідки ·"],
  filterPlaces: ["Filter places", "Фільтри місць"],
  moreFilters: ["More filters", "Додаткові фільтри"],
  quickFilters: ["Quick filters", "Швидкі фільтри"],
  outdoorPreset: ["Outdoors", "На природі"],
  indoorPreset: ["Indoors", "У приміщенні"],
  nearbyPreset: ["Within 100 km", "До 100 км"],
  activeFilters: [["active", "active"], ["активний", "активні", "активних"]],
  search: ["Search", "Пошук"],
  tripSearch: ["Place, town, or activity", "Місце, місто або заняття"],
  activity: ["Activity", "Заняття"],
  anyActivity: ["Any activity", "Усі заняття"],
  setting: ["Setting", "Простір"],
  anySetting: ["Any setting", "Будь-де"],
  age: ["Suggested age", "Рекомендований вік"],
  ages: ["Suggested ages", "Рекомендований вік"],
  anyAge: ["Any age", "Будь-який вік"],
  adult: ["Adult", "Дорослі"],
  underOne: ["Under 1", "До 1 року"],
  ageOption: [age => `Age ${age}`, age => `${age} р.`],
  distance: ["Distance", "Відстань"],
  anyDistance: ["Any distance", "Без обмежень"],
  within: [distance => `Within ${distance}`, distance => `До ${distance}`],
  km: ["km", "км"],
  pin: ["Map pin", "Позначка на карті"],
  anyPrecision: ["Any precision", "Усі позначки"],
  exactPins: ["Place pins", "Точні позначки"],
  areaPins: ["Area estimates", "Орієнтовні позначки"],
  visitStatus: ["Visit status", "Доступність"],
  anyStatus: ["Any status", "Усі статуси"],
  loadingPlaces: ["Loading places…", "Завантаження місць…"],
  placeCount: [["place", "places"], ["місце", "місця", "місць"]],
  allPlacesNote: ["Includes seasonal, historical, and unverified places.", "Також показано сезонні, історичні й неперевірені місця."],
  straightLine: ["Straight-line distance.", "Відстань по прямій."],
  areaEstimateNote: ["≈ marks an area estimate.", "≈ позначає орієнтовну відстань до району."],
  missingPins: [count => `${count} without a pin.`, count => `Без позначки на карті · ${count}.`],
  clearFilters: ["Clear filters", "Скинути фільтри"],
  sort: ["Sort places", "Сортування місць"],
  nearest: ["Nearest first", "Спочатку найближчі"],
  alphabetical: ["Name A–Z", "За назвою"],
  latest: ["Latest Instagram posts", "За новизною дописів"],
  noPlaces: ["No places match these filters. Try a different activity, age, or distance.", "За цими фільтрами нічого не знайдено. Спробуйте змінити заняття, вік або відстань."],
  morePlaces: ["Show more places", "Показати більше місць"],
  postIndex: ["Post index", "Архів дописів"],
  instagramSource: ["Instagram source", "Джерело в Instagram"],
  locationData: ["Location data from", "Дані про місця від"],
  osmContributors: ["OpenStreetMap contributors", "учасників OpenStreetMap"],
  and: ["and", "та"],
  details: ["Details", "Докладніше"],
  closeDetails: ["Close place details", "Закрити опис місця"],
  photoOf: [name => "Photo of " + name, name => "Фото місця «" + name + "»"],
  categoryPhoto: ["Illustrative activity image", "Ілюстрація виду занять"],
  photoBy: [author => "Photo by " + author, author => "Автор фото — " + author],
  croppedThumbnail: ["Cropped thumbnail", "Обрізана мініатюра"],
  area: ["Area", "Район"],
  country: ["Country", "Країна"],
  distanceFrom: [name => `Straight-line distance from ${name}`, name => `Відстань по прямій від точки «${name}»`],
  unavailable: ["Unavailable", "Немає даних"],
  areaEstimate: ["Area estimate", "Орієнтовна позначка"],
  mapsSearch: ["Search Google Maps", "Пошук у Google Maps"],
  viewAreaPin: ["View area pin", "Показати орієнтовну позначку"],
  searchByName: ["Search by name", "Пошук за назвою"],
  checked: [date => `Checked ${date}`, date => `Перевірено ${date}`],
  visitSource: ["Visit-status source", "Джерело даних про доступ"],
  instagramPosts: ["Instagram posts", "Дописи в Instagram"],
  placeLoadError: ["Couldn’t load places", "Не вдалося завантажити місця"],
  refresh: ["Refresh the page to try again.", "Оновіть сторінку, щоб спробувати ще раз."],
  start: ["Starting point", "Початкова точка"],
  closeStart: ["Close starting point", "Закрити вибір початкової точки"],
  startIntro: ["Enter a city to measure straight-line distances from its centre, or paste coordinates for an exact starting point. Your starting point stays in this browser.", "Введіть місто, щоб рахувати відстань по прямій від його центру, або вставте координати точної початкової точки. Вибрана точка зберігається в цьому браузері."],
  useLocation: ["Use my current location", "Використати моє місцезнаходження"],
  cityOrCoords: ["City or coordinates", "Місто або координати"],
  exampleCity: ["Kraków", "Краків"],
  saveHome: ["Save as Home", "Зберегти як дім"],
  matchingCities: ["Matching cities", "Знайдені міста"],
  resetStart: ["Use Warsaw centre", "Використати центр Варшави"],
  warsawCentre: ["Warsaw centre", "Центр Варшави"],
  cityCentre: [name => `${name} centre`, name => `${name} (центр)`],
  homeOrigin: ["Home", "Дім"],
  currentLocation: ["Current location", "Моє місцезнаходження"],
  enterOrigin: ["Enter a city or coordinates.", "Введіть місто або координати."],
  badCoords: ["Enter latitude and longitude, for example 52.2297, 21.0122.", "Введіть широту й довготу у форматі 52.2297, 21.0122."],
  findingCity: ["Finding city…", "Шукаємо місто…"],
  citySearchError: ["City search is unavailable. Try again or enter coordinates.", "Пошук міст недоступний. Спробуйте ще раз або введіть координати."],
  chooseCity: ["Choose a city", "Виберіть місто"],
  confirmCity: ["Choose the city you meant.", "Виберіть потрібне місто зі списку."],
  cityNotFound: ["City not found. Check the spelling or try a nearby city.", "Місто не знайдено. Перевірте написання або введіть назву сусіднього міста."],
  locationError: ["Location is unavailable. Enter a city or coordinates instead.", "Не вдалося визначити місцезнаходження. Введіть місто або координати."],
  locating: ["Getting your location…", "Визначаємо місцезнаходження…"],
  postsTitle: ["Instagram post index · Mikrowyprawy z Warszawy", "Архів дописів Instagram · Mikrowyprawy z Warszawy"],
  postsMeta: ["The Instagram post index behind the Mikrowyprawy z Warszawy trip guide.", "Архів дописів Instagram, на якому ґрунтується путівник Mikrowyprawy z Warszawy."],
  backToTrips: ["Back to trips", "Назад до подорожей"],
  postsHeading: ["Instagram post index", "Архів дописів Instagram"],
  postsIntro: ["Source posts from", "Оригінальні дописи від"],
  postsOrder: ["newest first after the pinned post.", "після закріпленого допису спочатку показано найновіші."],
  searchIndex: ["Search the post index", "Пошук в архіві дописів"],
  searchPosts: ["Search posts", "Пошук дописів"],
  postSearch: ["Place name or post number", "Назва місця або номер допису"],
  loadingPosts: ["Loading posts…", "Завантаження дописів…"],
  morePosts: ["Show more posts", "Показати більше дописів"],
  tripGuide: ["Trip guide", "Путівник"],
  pinnedPost: ["Pinned post", "Закріплений допис"],
  postNumber: [number => `Post ${number}`, number => `Допис ${number}`],
  noMappedPlaces: ["No mapped destination", "Без позначених місць"],
  mappedPlaces: [["mapped place", "mapped places"], ["позначене місце", "позначені місця", "позначених місць"]],
  noPosts: ["No posts match this search.", "Дописів за цим запитом не знайдено."],
  postCount: [["post", "posts"], ["допис", "дописи", "дописів"]],
  postLoadError: ["Couldn’t load posts. Refresh the page to try again.", "Не вдалося завантажити дописи. Оновіть сторінку, щоб спробувати ще раз."],
} satisfies Record<string, [Message, Message]>;

const languageKey = "yeromin.language";
export type Language = "en" | "uk" | "pl";

type MessageKey = keyof typeof messages;
type CountKey = {
  [K in MessageKey]: (typeof messages)[K][0] extends string[] ? K : never
}[MessageKey];
type FunctionKey = {
  [K in MessageKey]: (typeof messages)[K][0] extends (value: string) => string ? K : never
}[MessageKey];
type StringKey = Exclude<MessageKey, FunctionKey | CountKey>;

const pluralIndex: Partial<Record<Intl.LDMLPluralRule, number>> = { one: 0, few: 1, many: 2 };
const formats = {
  en: createFormats("en-GB"),
  uk: createFormats("uk-UA"),
  pl: createFormats("pl-PL"),
};

function createFormats(locale: string) {
  return {
    date: new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" }),
    number: new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }),
    plural: new Intl.PluralRules(locale),
  };
}

function isLanguage(value: string | null): value is Language {
  return value === "en" || value === "pl" || value === "uk";
}

function readLanguage(): Language {
  try {
    const saved = localStorage.getItem(languageKey);
    if (isLanguage(saved)) return saved;
  } catch {
    // The language switch still works for this page.
  }
  return "en";
}

export let language = readLanguage();

const polish: Record<MessageKey, Message> = {
  tripHeading: "Jednodniowe wycieczki z Warszawy",
  roadTravel: "Czas dojazdu",
  visitTime: "Czas na miejscu",
  planRoute: "Zaplanuj dojazd",
  cardDistance: distance => `${distance} w linii prostej`,
  noscriptTrips: "Włącz JavaScript, aby wyszukiwać i filtrować miejsca.",
  noscriptPosts: "Włącz JavaScript, aby przeszukiwać archiwum postów.",
  language: "Język",
  skip: "Przejdź do treści",
  navigation: "Nawigacja główna",
  siteHome: "Strona główna yeromin",
  home: "Start",
  trips: "Wycieczki",
  sunset: "Zachód słońca",
  homeTitle: "Warszawskie projekty · yeromin",
  homeMeta: "Znajdź pomysł na jednodniową wycieczkę z Warszawy i sprawdź godziny wschodu, zachodu słońca i zmierzchu.",
  homeHeading: "Warszawskie projekty",
  homeIntro: "Wybierz się na wycieczkę w okolice Warszawy lub sprawdź, kiedy zajdzie słońce.",
  tripProject: "Szukaj miejsc według aktywności, wieku i odległości.",
  sunsetProjectTitle: "Wschód i zachód słońca w Warszawie",
  sunsetProject: "Odliczanie do świtu i zachodu słońca.",
  tripMeta: "Znajdź pomysł na wycieczkę z Warszawy według dostępności, aktywności, wieku i odległości. Polecenia od Mikrowypraw z Warszawy i Amazing Poland Trip.",
  tripIntro: "Pomysły na jednodniowe wycieczki od",
  findTrip: "Znajdź cel wycieczki",
  placesToShow: "Wyświetlane miejsca",
  verified: "Sprawdzony dostęp",
  allPlaces: "Wszystkie miejsca",
  polandOnly: "Tylko Polska",
  from: "Skąd ·",
  filterPlaces: "Filtruj miejsca",
  moreFilters: "Więcej filtrów",
  quickFilters: "Szybkie filtry",
  outdoorPreset: "Na zewnątrz",
  indoorPreset: "Pod dachem",
  nearbyPreset: "Do 100 km",
  activeFilters: ["aktywny", "aktywne", "aktywnych"],
  search: "Szukaj",
  tripSearch: "Miejsce, miejscowość lub aktywność",
  activity: "Aktywność",
  anyActivity: "Dowolna aktywność",
  setting: "Rodzaj przestrzeni",
  anySetting: "Dowolna przestrzeń",
  age: "Sugerowany wiek",
  ages: "Sugerowany wiek",
  anyAge: "Dowolny wiek",
  adult: "Dorośli",
  underOne: "Poniżej roku",
  ageOption: age => `Wiek: ${age}`,
  distance: "Odległość",
  anyDistance: "Dowolna odległość",
  within: distance => `Do ${distance}`,
  km: "km",
  pin: "Punkt na mapie",
  anyPrecision: "Dowolna dokładność",
  exactPins: "Dokładne punkty",
  areaPins: "Orientacyjne punkty",
  visitStatus: "Dostępność",
  anyStatus: "Dowolny status",
  loadingPlaces: "Wczytywanie miejsc…",
  placeCount: ["miejsce", "miejsca", "miejsc"],
  allPlacesNote: "Także obiekty sezonowe, historyczne i niesprawdzone.",
  straightLine: "Odległość w linii prostej.",
  areaEstimateNote: "≈ oznacza odległość orientacyjną.",
  missingPins: count => `Bez punktu na mapie: ${count}.`,
  clearFilters: "Wyczyść filtry",
  sort: "Sortuj miejsca",
  nearest: "Najbliższe",
  alphabetical: "Nazwa od A do Z",
  latest: "Najnowsze posty na Instagramie",
  noPlaces: "Brak miejsc pasujących do filtrów. Zmień aktywność, wiek lub odległość.",
  morePlaces: "Pokaż więcej miejsc",
  postIndex: "Archiwum postów",
  instagramSource: "Źródło na Instagramie",
  locationData: "Dane o lokalizacji od",
  osmContributors: "współtwórców OpenStreetMap",
  and: "i",
  details: "Szczegóły",
  closeDetails: "Zamknij szczegóły miejsca",
  photoOf: name => `Zdjęcie: ${name}`,
  categoryPhoto: "Zdjęcie ilustracyjne",
  photoBy: author => `Autor zdjęcia: ${author}`,
  croppedThumbnail: "Wykadrowana miniatura",
  area: "Okolica",
  country: "Kraj",
  distanceFrom: name => `W linii prostej (${name})`,
  unavailable: "Brak danych",
  areaEstimate: "Orientacyjny punkt",
  mapsSearch: "Szukaj w Google Maps",
  viewAreaPin: "Pokaż orientacyjny punkt",
  searchByName: "Szukaj według nazwy",
  checked: date => `Sprawdzono: ${date}`,
  visitSource: "Informacje o dostępności",
  instagramPosts: "Posty na Instagramie",
  placeLoadError: "Nie udało się wczytać miejsc",
  refresh: "Odśwież stronę, aby spróbować ponownie.",
  start: "Punkt startowy",
  closeStart: "Zamknij wybór punktu startowego",
  startIntro: "Wpisz miasto, aby liczyć odległość w linii prostej od jego centrum, lub podaj współrzędne punktu startowego. Wybór zostanie zapisany w tej przeglądarce.",
  useLocation: "Użyj mojej lokalizacji",
  cityOrCoords: "Miasto lub współrzędne",
  exampleCity: "Kraków",
  saveHome: "Zapisz punkt startowy",
  matchingCities: "Pasujące miasta",
  resetStart: "Użyj centrum Warszawy",
  warsawCentre: "Centrum Warszawy",
  cityCentre: name => `${name} (centrum)`,
  homeOrigin: "Dom",
  currentLocation: "Moja lokalizacja",
  enterOrigin: "Wpisz miasto lub współrzędne.",
  badCoords: "Wpisz szerokość i długość geograficzną, np. 52.2297, 21.0122.",
  findingCity: "Wyszukiwanie miasta…",
  citySearchError: "Wyszukiwanie miast jest niedostępne. Spróbuj ponownie lub podaj współrzędne.",
  chooseCity: "Wybierz miasto",
  confirmCity: "Wybierz właściwe miasto z listy.",
  cityNotFound: "Nie znaleziono miasta. Sprawdź pisownię lub wpisz nazwę pobliskiego miasta.",
  locationError: "Nie udało się określić lokalizacji. Wpisz miasto lub współrzędne.",
  locating: "Ustalanie lokalizacji…",
  postsTitle: "Archiwum postów na Instagramie · Mikrowyprawy z Warszawy",
  postsMeta: "Archiwum postów na Instagramie, na których opiera się przewodnik Mikrowyprawy z Warszawy.",
  backToTrips: "Wróć do wycieczek",
  postsHeading: "Archiwum postów na Instagramie",
  postsIntro: "Oryginalne posty od",
  postsOrder: "po przypiętym poście najpierw wyświetlamy najnowsze.",
  searchIndex: "Przeszukaj archiwum postów",
  searchPosts: "Szukaj postów",
  postSearch: "Nazwa miejsca lub numer posta",
  loadingPosts: "Wczytywanie postów…",
  morePosts: "Pokaż więcej postów",
  tripGuide: "Przewodnik",
  pinnedPost: "Przypięty post",
  postNumber: number => `Post ${number}`,
  noMappedPlaces: "Brak miejsca na mapie",
  mappedPlaces: ["miejsce na mapie", "miejsca na mapie", "miejsc na mapie"],
  noPosts: "Brak postów pasujących do wyszukiwania.",
  postCount: ["post", "posty", "postów"],
  postLoadError: "Nie udało się wczytać postów. Odśwież stronę, aby spróbować ponownie.",
};

function lookup(key: MessageKey): Message {
  return language === "pl" ? polish[key] : messages[key][language === "uk" ? 1 : 0];
}

export function t(key: StringKey): string;
export function t(key: FunctionKey, value: string | number): string;
export function t(key: MessageKey, value?: string | number): string {
  const message = lookup(key);
  if (typeof message === "string") return message;
  if (typeof message === "function" && value !== undefined) return message(String(value));
  throw new Error(`Invalid translation parameters for ${key}`);
}

export function formatNumber(value: number) {
  return formats[language].number.format(value);
}

export function formatDate(value: string) {
  return formats[language].date.format(new Date(value + "T00:00:00Z"));
}

export function formatCount(value: number, key: CountKey) {
  const words = lookup(key);
  if (typeof words === "string" || typeof words === "function") throw new Error(`Missing plural forms for ${key}`);
  const plural = formats[language].plural.select(value);
  return `${formatNumber(value)} ${words[pluralIndex[plural] ?? 1]}`;
}

function staticMessage(key: string | null) {
  if (key && Object.hasOwn(messages, key)) {
    const message = lookup(key as MessageKey);
    if (typeof message === "string") return message;
  }
}

function translatePage() {
  document.documentElement.lang = language;
  for (const element of document.querySelectorAll<HTMLElement>("[data-i18n]")) {
    const message = staticMessage(element.dataset.i18n ?? null);
    if (message !== undefined) element.textContent = message;
  }
  for (const attribute of ["aria-label", "placeholder", "content"]) {
    const key = `data-i18n-${attribute}`;
    for (const element of document.querySelectorAll(`[${key}]`)) {
      const message = staticMessage(element.getAttribute(key));
      if (message !== undefined) element.setAttribute(attribute, message);
    }
  }
}

export function wireLanguageSwitch(onChange?: () => void | Promise<void>) {
  const select = document.querySelector<HTMLSelectElement>("#site-language");
  if (!select) throw new Error("Missing language selector");
  select.value = language;
  translatePage();
  select.hidden = false;
  void onChange?.();
  select.addEventListener("change", () => {
    if (!isLanguage(select.value)) return;
    language = select.value;
    try {
      localStorage.setItem(languageKey, language);
    } catch {
      // The language switch still works for this page.
    }
    translatePage();
    void onChange?.();
  });
}
