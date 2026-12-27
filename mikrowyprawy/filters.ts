import { normalize } from "./catalog.ts";
import type { Place } from "./model.ts";

export type Scope = "verified" | "all" | "amazingpolandtrip";

const verifiedStatuses = new Set(["Open to visitors", "Open by booking / schedule"]);
const collator = new Intl.Collator("pl");

export function filterPlaces(places: Place[], scope: Scope, filters: FormData, order: string) {
  const q = String(filters.get("q") ?? "");
  const activity = filters.get("activity");
  const setting = filters.get("setting");
  const age = String(filters.get("age") ?? "");
  const within = String(filters.get("within") ?? "");
  const pin = filters.get("pin");
  const status = filters.get("status");
  const poland = filters.has("poland");
  const terms = normalize(q).split(/\s+/u).filter(Boolean);
  const chosenAge = age === "" ? null : Number(age);
  const maxDistance = within === "" ? Infinity : Number(within);
  const matches = places.filter(place =>
    (scope === "verified" ? verifiedStatuses.has(place.status) : scope === "all" || place.sources.has(scope))
    && (!poland || place.country === "PL")
    && (!status || place.status === status)
    && (!activity || place.activity === activity)
    && (!setting || place.setting === setting)
    && (chosenAge === null || (chosenAge >= place.minAge && chosenAge <= (place.maxAge ?? Infinity)))
    && (!pin || (place.pin && (place.geo?.precision ?? "place") === pin))
    && place.distance <= maxDistance
    && terms.every(term => place.keywords.includes(term))
  );

  return matches.sort((a, b) => {
    if (order === "near" && a.distance !== b.distance) return a.distance - b.distance;
    if (order === "recent" && a.latestPostIndex !== b.latestPostIndex) return a.latestPostIndex - b.latestPostIndex;
    return collator.compare(a.name, b.name);
  });
}
