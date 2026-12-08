import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { countryName } from "../mikrowyprawy/cities.ts";
import catalog from "../mikrowyprawy/data/catalog.json";
import polishLabels from "../mikrowyprawy/data/labels.pl.json";
import polishCopy from "../mikrowyprawy/data/catalog.pl.json";
import ukrainianCopy from "../mikrowyprawy/data/catalog.uk.json";
import pins from "../mikrowyprawy/data/place-pins.json";
import photos from "../mikrowyprawy/data/place-photos.json";
import { directionsUrl, distanceBetween, validPin } from "../mikrowyprawy/model.ts";

describe("catalog integrity", () => {
  const placesById = new Map(catalog.places.map(place => [place.id, place]));
  const postsByNumber = new Map(catalog.posts.map(post => [post.number, post]));

  it("uses real region codes and classifies Park Gródek as a Polish place", () => {
    expect(catalog.places.filter(place => !countryName(place.country, "en"))).toEqual([]);
    expect(placesById.get("APT-AEBB710487")).toMatchObject({
      name: "Park Gródek", locality: "Jaworzno", country: "PL", area: "Regional Poland",
    });
    expect(countryName("PL", "pl")).toBe("Polska");
    expect(countryName("Колишній кар’єр із бірюзовою водою та дерев’яними містками.", "uk")).toBeUndefined();
  });

  it("preserves unique identities and links every place and post in both directions", () => {
    expect(placesById.size).toBe(catalog.places.length);
    expect(postsByNumber.size).toBe(catalog.posts.length);
    expect(new Set(catalog.posts.map(post => post.url)).size).toBe(catalog.posts.length);
    expect(catalog.places.flatMap(place => place.posts.filter((number: number) => !postsByNumber.get(number)?.places.includes(place.id)))).toEqual([]);
    expect(catalog.posts.flatMap(post => post.places.filter(id => !placesById.get(id)?.posts.includes(post.number)))).toEqual([]);
    expect(catalog.posts.filter(post => [799, 800, 801].includes(post.number)).map(post => post.number)).toEqual([801, 800, 799]);
    expect(postsByNumber.get(799)?.places).toHaveLength(8);
    expect(postsByNumber.get(800)?.places).toHaveLength(2);
  });

  it("has valid coordinates, photo files, and Polish copy for every description and access note", () => {
    const labels: Record<string, string> = polishLabels;
    const copy: Record<string, string> = polishCopy;
    for (const place of catalog.places) {
      expect(place.pin === undefined || validPin(place.pin), place.id).toBe(true);
      for (const label of [place.area, place.activity, place.setting, place.status]) {
        expect(labels[label], label).toBeTruthy();
      }
      expect(copy[place.description], place.id).toBeTruthy();
      if (place.access) expect(copy[place.access], place.id).toBeTruthy();
    }
    for (const [id, pin] of Object.entries(pins)) {
      expect(placesById.has(id), id).toBe(true);
      expect(validPin(pin.coordinates), id).toBe(true);
    }
    for (const [id, photo] of Object.entries(photos)) {
      expect(placesById.has(id), id).toBe(true);
      expect(existsSync(`mikrowyprawy/images/places/${photo.file}`), id).toBe(true);
    }
  });

  it("keeps the verified museum details linked to post 799", () => {
    const translations: Record<string, string> = ukrainianCopy;
    for (const id of ["MZ-45036B9560", "MZ-3D6ADF7A2F"] as const) {
      const place = placesById.get(id);
      expect(place).toMatchObject({
        posts: expect.arrayContaining([799]), setting: "Mixed", status: "Open to visitors",
        evidence: expect.stringMatching(/^https:\/\//), checked: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/),
      });
      expect(translations[place?.access ?? ""]).toBeTruthy();
      expect(pins[id].precision).toBe("place");
    }
  });
});

it("measures straight-line distance and routes by name when a pin represents an area", () => {
  expect(distanceBetween([0, 0], [0, 1])).toBeCloseTo(111.195, 2);
  expect(distanceBetween([52.2297, 21.0122], [52.2297, 21.0122])).toBe(0);
  expect(validPin([91, 21])).toBe(false);
  const route = new URL(directionsUrl([52.2297, 21.0122], {
    name: "Park Gródek",
    locality: "Jaworzno",
    pin: [50.22, 19.29],
    geo: { coordinates: [50.22, 19.29], precision: "area", name: "Jaworzno", source: "Geoportal", url: "https://geoportal.gov.pl" },
  }));
  expect(route.pathname).toBe("/maps/dir/");
  expect(route.searchParams.get("origin")).toBe("52.2297,21.0122");
  expect(route.searchParams.get("destination")).toBe("Park Gródek, Jaworzno");
});
