import { formatCount, formatDate, formatNumber, language, t, wireLanguageSwitch } from "../assets/i18n.ts";
import { ageLabel, catalogCopy, catalogLabel, externalLink, fetchData, loadCatalog, loadCatalogTranslation, normalize } from "./catalog.ts";
import { cityNameForDisplay, countryLabel, findCities, type City } from "./cities.ts";
import { createBatchRenderer } from "./batch-list.ts";
import { filterPlaces, type Scope } from "./filters.ts";

import { requiredElement } from "../assets/dom.ts";
import { directionsUrl, distanceBetween, validPin, type CatalogPost, type Pin, type Place, type PlaceGeo, type PlacePhoto, type Start } from "./model.ts";

const defaultStart: Start = { name: "Warsaw centre", pin: [52.2297, 21.0122] };
const startKey = "mikrowyprawy.start";
const statusLabels = new Map([
  ["Open by booking / schedule", "Booking or schedule"],
  ["Exterior / public route", "Exterior or public route"],
  ["Seasonal / check dates", "Seasonal"],
  ["Check event access", "Check event access"],
]);
const activityImages = new Map([
  ["Animals & farms", "farm"],
  ["Architecture & city walk", "city"],
  ["Art & exhibitions", "gallery"],
  ["Beach & water", "water"],
  ["Castle, palace & heritage", "castle"],
  ["Events & festivals", "stage"],
  ["Family play", "playground"],
  ["Food & drink", "cafe"],
  ["Gardens & flowers", "garden"],
  ["Hands-on workshops", "workshop"],
  ["Historic site & ruins", "castle"],
  ["Kayaking", "kayak"],
  ["Markets & vintage", "vintage"],
  ["Museum & history", "museum"],
  ["Nature walk & hiking", "hiking"],
  ["Park & playground", "playground"],
  ["Pools & water parks", "water"],
  ["Scenic transport", "rail"],
  ["Science & discovery", "science"],
  ["Seasonal farm", "farm"],
  ["Shopping & vintage", "vintage"],
  ["Sport & adventure", "adventure"],
  ["Stay & accommodation", "lodging"],
  ["Theatre & performances", "stage"],
  ["Theme & adventure park", "playground"],
  ["Viewpoint", "hiking"],
  ["Wellness", "lodging"],
]);

const $ = (selector: string) => requiredElement(selector, HTMLElement);
const select = (name: string) => requiredElement(`#filters [name="${name}"]`, HTMLSelectElement);
const filterForm = requiredElement("#filters", HTMLFormElement);
const fields = {
  activity: select("activity"),
  setting: select("setting"),
  age: select("age"),
  within: select("within"),
  status: select("status"),
  q: requiredElement("#filters [name=q]", HTMLInputElement),
};
const renderCards = createBatchRenderer($("#places"), 24, createCard);
const placeDialog = requiredElement("#place-dialog", HTMLDialogElement);
const startDialog = requiredElement("#start-dialog", HTMLDialogElement);
const startForm = requiredElement("#custom-start", HTMLFormElement);
const scopes = [...document.querySelectorAll<HTMLButtonElement>("[data-scope]")];
const sortOrder = requiredElement("#sort-order", HTMLSelectElement);
const moreFilters = requiredElement("#more-filters", HTMLDetailsElement);
const presets = [...filterForm.querySelectorAll<HTMLButtonElement>("[data-filter][data-value]")].map(button => ({
  button,
  select: button.dataset.filter === "setting" ? fields.setting : fields.within,
  value: button.dataset.value ?? "",
}));

let start = readStart();
let scope: Scope = "verified";
let places: Place[] = [];
let postsByNumber = new Map<number, CatalogPost>();
let loaded = false;
let loadFailed = false;

function readStart(): Start {
  try {
    const saved = JSON.parse(localStorage.getItem(startKey) ?? "null");
    if (saved && validPin(saved.pin)) {
      if (typeof saved.city === "string" && saved.city && typeof saved.name === "string") {
        return { name: saved.name, pin: saved.pin, city: saved.city };
      }
      const name = saved.name === "Current location" ? "Current location" : "Home";
      return { name, pin: saved.pin };
    }
  } catch {
    // The default also works when browser storage is unavailable.
  }
  return defaultStart;
}

function startLabel() {
  if (start === defaultStart) return t("warsawCentre");
  if (start.city) {
    const name = start.name.replace(/ centre$/u, "");
    return t("cityCentre", cityNameForDisplay(start.city, name));
  }
  return t(start.name === "Current location" ? "currentLocation" : "homeOrigin");
}

function updateDistances() {
  $("#start-name").textContent = startLabel();
  for (const place of places) {
    place.distance = place.pin ? distanceBetween(start.pin, place.pin) : Infinity;
  }
}

function formatDistance(place: Place) {
  const { distance } = place;
  if (!Number.isFinite(distance)) return "";
  const estimate = place.geo?.precision === "area";
  if (estimate && distance < 1) return "≈ 0–1 " + t("km");
  const value = distance < 20 && !estimate ? distance : Math.round(distance);
  return (estimate ? "≈ " : "") + formatNumber(value) + " " + t("km");
}

function titleFor(place: Place) {
  return place.name.replace(/,?\s+Warszawa$/u, "");
}

function fillSelect(select: HTMLSelectElement, entries: [string | number, string][]) {
  for (const [value, label] of entries) select.add(new Option(label, String(value)));
}

function updateOptions(select: HTMLSelectElement, entries: [string | number, string][]) {
  const value = select.value;
  select.length = 1;
  fillSelect(select, entries);
  select.value = value;
}

function statusLabel(value: string) {
  return language === "en" ? statusLabels.get(value) ?? value : catalogLabel(value);
}

function setupOptions() {
  const compare = new Intl.Collator(language).compare;
  const activities = [...new Set(places.map(place => place.activity))].map((value): [string, string] => [value, catalogLabel(value)]);
  updateOptions(fields.activity, activities.sort((a, b) => compare(a[1], b[1])));
  updateOptions(fields.age, Array.from({ length: 19 }, (_, age) => [
    age, age === 0 ? t("underOne") : age === 18 ? t("adult") : t("ageOption", age),
  ]));
  const statuses = [...new Set(places.map(place => place.status))].map((value): [string, string] => [value, statusLabel(value)]);
  updateOptions(fields.status, statuses.sort((a, b) => compare(a[1], b[1])));
  for (const option of [...fields.setting.options].slice(1)) option.textContent = catalogLabel(option.value);
  for (const option of [...fields.within.options].slice(1)) {
    option.textContent = t("within", formatNumber(Number(option.value)) + " " + t("km"));
  }
}


function tag(text: string, className: string, setting?: string) {
  const span = document.createElement("span");
  span.className = className;
  span.textContent = text;
  if (setting) span.dataset.setting = setting;
  return span;
}

function createCard(place: Place) {
  const template = requiredElement("#place-card", HTMLTemplateElement);
  const card = document.importNode(template.content, true);
  const thumbnail = requiredElement(".place-photo", HTMLImageElement, card);
  const category = activityImages.get(place.activity) ?? "hiking";
  const showCategoryImage = () => {
    thumbnail.alt = "";
    thumbnail.title = t("categoryPhoto");
    thumbnail.src = `/mikrowyprawy/images/${category}.jpg`;
  };
  if (place.photo) {
    thumbnail.alt = t("photoOf", place.name);
    thumbnail.addEventListener("error", showCategoryImage, { once: true });
    thumbnail.src = `/mikrowyprawy/images/places/${encodeURIComponent(place.photo.file)}`;
  } else {
    showCategoryImage();
  }
  const tags = requiredElement(".place-tags", HTMLElement, card);
  tags.append(tag(catalogLabel(place.setting), "place-tag", place.setting), tag(ageLabel(place), "place-tag age-tag"));
  const distance = requiredElement(".place-distance", HTMLElement, card);
  const displayedDistance = formatDistance(place);
  distance.textContent = displayedDistance ? t("cardDistance", displayedDistance) : "";
  if (place.geo?.precision === "area") distance.title = t("areaEstimate") + " · " + place.geo.name;
  requiredElement(".place-context", HTMLElement, card).textContent = catalogLabel(place.activity) + " · " + (place.locality ?? catalogLabel(place.area));
  requiredElement("h3", HTMLElement, card).textContent = titleFor(place);
  requiredElement(".place-description", HTMLElement, card).textContent = catalogCopy(place.description);
  if (place.status !== "Open to visitors") {
    const status = document.createElement("p");
    status.className = "place-status";
    status.textContent = statusLabel(place.status);
    requiredElement(".place-text", HTMLElement, card).append(status);
  }
  requiredElement(".map-link", HTMLAnchorElement, card).href = place.mapTarget;
  requiredElement(".details-label", HTMLElement, card).textContent = t("details");
  requiredElement(".details-button", HTMLElement, card).addEventListener("click", () => showDetails(place));
  return card;
}

function renderResults() {
  const filters = new FormData(filterForm);
  const matches = filterPlaces(places, scope, filters, sortOrder.value);
  const count = matches.length;
  $("#result-count").textContent = formatCount(count, "placeCount");
  const notes = [];
  const missingPins = matches.filter(place => !place.pin).length;
  if (matches.some(place => place.geo?.precision === "area")) notes.push(t("areaEstimateNote"));
  if (missingPins) notes.push(t("missingPins", formatNumber(missingPins)));
  $("#result-note").textContent = notes.join(" ");
  $("#empty-places").hidden = count !== 0;
  const active = [...filters.values()].filter(value => typeof value === "string" && value.trim()).length;
  $("#active-filters").textContent = active ? formatCount(active, "activeFilters") : "";
  $("#clear-filters").hidden = active === 0;
  for (const { button, select, value } of presets) {
    button.setAttribute("aria-pressed", String(select.value === value));
  }
  renderCards(matches);
}

function detailRow(label: string, value: string) {
  const wrapper = document.createElement("div");
  const term = document.createElement("dt");
  const detail = document.createElement("dd");
  term.textContent = label;
  detail.textContent = value;
  wrapper.append(term, detail);
  return wrapper;
}

function showDetails(place: Place) {
  $("#place-title").textContent = place.name;
  const description = document.createElement("p");
  description.textContent = catalogCopy(place.description);

  const meta = document.createElement("dl");
  meta.className = "detail-meta";
  meta.append(
    detailRow(t("visitStatus"), catalogLabel(place.status)),
    detailRow(t("ages"), ageLabel(place)),
    detailRow(t("activity"), catalogLabel(place.activity)),
    detailRow(t("setting"), catalogLabel(place.setting)),
    detailRow(t("area"), place.locality ?? catalogLabel(place.area)),
    detailRow(t("country"), place.country ? countryLabel(place.country) : t("unavailable")),
    detailRow(t("distanceFrom", startLabel()), formatDistance(place) || t("unavailable")),
    detailRow(t("roadTravel"), t("unavailable")),
    detailRow(t("visitTime"), t("unavailable")),
  );
  if (place.geo) {
    const label = t(place.geo.precision === "area" ? "areaEstimate" : "pin");
    meta.append(detailRow(label, place.geo.name));
  }

  const body = $("#place-details");
  body.replaceChildren(description, meta);
  if (place.photo) {
    const { author, title, source, license, licenseUrl } = place.photo;
    const credit = document.createElement("p");
    credit.className = "detail-section";
    credit.append(
      t("photoBy", author), " · ", externalLink(title, source),
      " · ", externalLink(license, licenseUrl), " · ", t("croppedThumbnail"),
    );
    body.append(credit);
  }
  if (place.access) {
    const access = document.createElement("p");
    access.textContent = catalogCopy(place.access);
    body.append(access);
  }

  const sources = document.createElement("div");
  sources.className = "detail-links";
  const mapLabel = place.mapTarget === place.map && !place.map.includes("?cid=") ? t("mapsSearch") : "Google Maps";
  sources.append(
    externalLink(t("planRoute"), directionsUrl(start.pin, place), "button button-primary"),
    externalLink(mapLabel, place.mapTarget),
  );
  if (place.geo) {
    if (place.geo.precision === "area" && place.pin) {
      sources.append(externalLink(t("viewAreaPin"), mapsPin(place.pin)));
    } else if (place.mapTarget !== place.map) {
      sources.append(externalLink(t("searchByName"), place.map));
    }
    sources.append(externalLink(place.geo.source, place.geo.url));
  }
  if (place.evidence && place.checked) {
    const checked = document.createElement("p");
    checked.textContent = t("checked", formatDate(place.checked));
    sources.append(externalLink(t("visitSource"), place.evidence), checked);
  }
  body.append(sources);

  const sourcePosts = document.createElement("section");
  sourcePosts.className = "detail-section";
  const postsHeading = document.createElement("h3");
  postsHeading.textContent = t("instagramPosts");
  const postLinks = document.createElement("ul");
  postLinks.className = "detail-posts";
  for (const number of place.posts) {
    const post = postsByNumber.get(number);
    if (!post) continue;
    const sourceLabel = post.source ? ` · @${post.source}` : "";
    const li = document.createElement("li");
    li.append(externalLink(t("postNumber", number) + sourceLabel, post.url));
    postLinks.append(li);
  }
  sourcePosts.append(postsHeading, postLinks);
  body.append(sourcePosts);
  placeDialog.showModal();
}

function selectScope(nextScope: Scope) {
  scope = nextScope;
  for (const button of scopes) button.setAttribute("aria-pressed", String(button.dataset.scope === scope));
  $("#status-field").hidden = scope === "verified";
  if (scope === "verified") fields.status.value = "";
  renderResults();
}

function selectStart(nextStart: Start = defaultStart) {
  start = nextStart;
  try {
    if (start === defaultStart) localStorage.removeItem(startKey);
    else localStorage.setItem(startKey, JSON.stringify(start));
  } catch {
    // Keep the origin in memory if browser storage is unavailable.
  }
  updateDistances();
  renderResults();
  startDialog.close();
}

function wireStartingPoint() {
  const message = $("#start-message");
  const useLocation = requiredElement("#use-location", HTMLButtonElement);
  const origin = requiredElement("[name=origin]", HTMLInputElement, startForm);
  const citySelect = requiredElement("[name=city]", HTMLSelectElement, startForm);
  const cityField = requiredElement(".city-choice", HTMLLabelElement, startForm);
  const save = requiredElement("button[type=submit]", HTMLButtonElement, startForm);
  let cities: City[] = [];
  let request = 0;

  function resetLookup() {
    request++;
    cities = [];
    cityField.hidden = true;
    citySelect.disabled = true;
    save.disabled = false;
    useLocation.disabled = false;
    message.textContent = "";
  }

  function beginLookup(status: string) {
    save.disabled = true;
    useLocation.disabled = true;
    message.textContent = status;
    return ++request;
  }

  function finishLookup(id: number) {
    if (id !== request || !startDialog.open) return false;
    save.disabled = false;
    useLocation.disabled = false;
    return true;
  }

  function saveCity({ name, label, pin }: City) {
    selectStart({ name: name + " centre", pin, city: label });
  }

  $("#open-start").addEventListener("click", () => {
    resetLookup();
    origin.value = start.city ?? (start === defaultStart ? "" : start.pin.join(", "));
    startDialog.showModal();
  });
  origin.addEventListener("input", resetLookup);

  startForm.addEventListener("submit", async event => {
    event.preventDefault();
    const chosenCity = citySelect.value ? cities[Number(citySelect.value)] : undefined;
    if (chosenCity) {
      saveCity(chosenCity);
      return;
    }

    const value = origin.value.trim();
    if (!value) {
      message.textContent = t("enterOrigin");
      return;
    }
    const parts = value.match(/^([+-]?\d+(?:\.\d+)?)(?:\s*,\s*|\s+)([+-]?\d+(?:\.\d+)?)$/u);
    if (parts) {
      const pin = parts.slice(1).map(Number);
      if (validPin(pin)) selectStart({ name: "Home", pin });
      else message.textContent = t("badCoords");
      return;
    }

    const lookup = beginLookup(t("findingCity"));
    let results;
    try {
      results = await findCities(value);
    } catch {
      if (finishLookup(lookup)) message.textContent = t("citySearchError");
      return;
    }
    if (!finishLookup(lookup)) return;
    if (results.length === 1) {
      saveCity(results[0]);
    } else if (results.length) {
      cities = results;
      citySelect.replaceChildren(new Option(t("chooseCity"), ""));
      fillSelect(citySelect, cities.map((city, index) => [index, city.displayLabel]));
      citySelect.disabled = false;
      cityField.hidden = false;
      citySelect.focus();
      message.textContent = t("confirmCity");
    } else {
      message.textContent = t("cityNotFound");
    }
  });

  useLocation.addEventListener("click", () => {
    if (!navigator.geolocation) {
      message.textContent = t("locationError");
      return;
    }
    const lookup = beginLookup(t("locating"));
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        if (finishLookup(lookup)) selectStart({ name: "Current location", pin: [coords.latitude, coords.longitude] });
      },
      () => {
        if (finishLookup(lookup)) message.textContent = t("locationError");
      },
      { timeout: 10000 },
    );
  });

  $("#reset-start").addEventListener("click", () => selectStart());
}

function mapsPin(pin: Pin) {
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(pin.join(","));
}

async function renderLanguage() {
  $("#start-name").textContent = startLabel();
  if (!loaded) {
    $("#result-count").textContent = t(loadFailed ? "placeLoadError" : "loadingPlaces");
    $("#result-note").textContent = loadFailed ? t("refresh") : "";
    return;
  }
  const selectedLanguage = language;
  await loadCatalogTranslation();
  if (language !== selectedLanguage) return;
  setupOptions();
  for (const place of places) {
    place.keywords = normalize([
      place.name, place.locality, place.area, place.activity, place.description, place.geo?.name,
      catalogLabel(place.area), catalogLabel(place.activity), catalogCopy(place.description),
    ].join(" "));
  }
  renderResults();
}

async function init() {
  const [catalog, pins, photos] = await Promise.all([
    loadCatalog(),
    fetchData<Record<string, PlaceGeo>>("place-pins.json"),
    fetchData<Partial<Record<string, PlacePhoto>>>("place-photos.json").catch(() => ({} as Partial<Record<string, PlacePhoto>>)),
  ]);
  loaded = true;
  postsByNumber = new Map(catalog.posts.map(post => [post.number, post]));
  const postOrder = new Map(catalog.posts.map((post, index) => [post.number, index]));
  places = catalog.places.map(place => {
    const stored = pins[place.id];
    const geo = validPin(stored?.coordinates) ? stored : undefined;
    return {
      ...place,
      geo,
      latestPostIndex: Math.min(...place.posts.map(number => postOrder.get(number) ?? Infinity)),
      sources: new Set(place.posts.map(number => postsByNumber.get(number)?.source).filter((source): source is string => Boolean(source))),
      photo: photos[place.id],
      pin: geo?.coordinates ?? (validPin(place.pin) ? place.pin : undefined),
      distance: Infinity,
      keywords: "",
      mapTarget: geo?.precision === "place" ? mapsPin(geo.coordinates) : place.map,
    };
  });
  updateDistances();
  await renderLanguage();

  for (const button of scopes) button.addEventListener("click", () => {
    const next = button.dataset.scope;
    if (next === "verified" || next === "all" || next === "amazingpolandtrip") selectScope(next);
  });
  filterForm.addEventListener("submit", event => event.preventDefault());
  filterForm.addEventListener("input", renderResults);
  for (const { button, select, value } of presets) {
    button.addEventListener("click", () => {
      select.value = select.value === value ? "" : value;
      renderResults();
    });
  }
  sortOrder.addEventListener("change", renderResults);
  $("#clear-filters").addEventListener("click", () => {
    filterForm.reset();
    renderResults();
    fields.q.focus();
  });
  wireStartingPoint();
}

moreFilters.open = !window.matchMedia("(max-width: 620px)").matches;
wireLanguageSwitch(renderLanguage);
init().catch(error => {
  loadFailed = true;
  loaded = false;
  renderLanguage();
  console.error(error);
});
