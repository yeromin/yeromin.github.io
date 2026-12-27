import { expect, it } from "vitest";
import { filterPlaces } from "../mikrowyprawy/filters.ts";
import type { Place } from "../mikrowyprawy/model.ts";

const place: Place = {
  id: "local", name: "Łąka", area: "Warsaw", country: "PL", activity: "Nature walk & hiking",
  setting: "Outdoor", ages: "4–12", minAge: 4, maxAge: 12, description: "Meadow",
  status: "Open to visitors", map: "https://maps.google.com", mapTarget: "https://maps.google.com",
  posts: [1], sources: new Set(["amazingpolandtrip"]), latestPostIndex: 2,
  pin: [52.3, 21], distance: 12, keywords: "laka meadow",
};

it("combines scope, country, age, activity, search, precision, and distance filters", () => {
  const form = new FormData();
  for (const [name, value] of Object.entries({
    q: "ŁąKA", poland: "on", age: "12", within: "12", setting: "Outdoor",
    pin: "place", activity: "Nature walk & hiking",
  })) form.set(name, value);
  const entries = [
    place,
    { ...place, id: "far", distance: 13 },
    { ...place, id: "foreign", country: "DE" },
    { ...place, id: "old", minAge: 13 },
    { ...place, id: "unknown", pin: undefined },
    { ...place, id: "other", sources: new Set<string>() },
  ];
  expect(filterPlaces(entries, "amazingpolandtrip", form, "near").map(place => place.id)).toEqual(["local"]);
  expect(filterPlaces(entries, "all", form, "near").map(place => place.id)).toEqual(["local", "other"]);
  form.set("status", "Access unverified");
  expect(filterPlaces(entries, "all", form, "near")).toEqual([]);
});

it("keeps ungeocoded places in all-distance results and sorts latest by catalog post order", () => {
  const entries = [
    place,
    { ...place, id: "unmapped", pin: undefined, distance: Infinity, latestPostIndex: 1 },
  ];
  expect(filterPlaces(entries, "verified", new FormData(), "recent").map(place => place.id)).toEqual(["unmapped", "local"]);
  expect(filterPlaces(entries, "verified", new FormData(), "near").map(place => place.id)).toEqual(["local", "unmapped"]);
});
