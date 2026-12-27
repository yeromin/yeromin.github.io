export type Pin = [latitude: number, longitude: number];

export interface CatalogPlace {
  id: string;
  name: string;
  locality?: string;
  area: string;
  country: string;
  activity: string;
  setting: string;
  ages: string;
  minAge: number;
  maxAge: number | null;
  description: string;
  status: string;
  map: string;
  pin?: Pin;
  posts: number[];
  access?: string;
  evidence?: string;
  checked?: string;
}

export interface CatalogPost {
  number: number;
  url: string;
  note: string;
  places: string[];
  source?: string;
  coverageNote?: string;
}

export interface Catalog {
  checkedOn: string;
  places: CatalogPlace[];
  posts: CatalogPost[];
}

export interface PlaceGeo {
  coordinates: Pin;
  precision: "area" | "place";
  name: string;
  source: string;
  url: string;
}

export interface PlacePhoto {
  file: string;
  title: string;
  author: string;
  source: string;
  license: string;
  licenseUrl: string;
}

export interface Place extends CatalogPlace {
  geo?: PlaceGeo;
  photo?: PlacePhoto;
  latestPostIndex: number;
  sources: Set<string>;
  mapTarget: string;
  distance: number;
  keywords: string;
}

export interface Start {
  name: string;
  pin: Pin;
  city?: string;
}

export function validPin(pin: unknown): pin is Pin {
  return Array.isArray(pin) && pin.length === 2 && pin.every(Number.isFinite)
    && Math.abs(pin[0]) <= 90 && Math.abs(pin[1]) <= 180;
}

function radians(value: number) {
  return value * Math.PI / 180;
}

export function distanceBetween([startLat, startLon]: Pin, [endLat, endLon]: Pin) {
  const latTerm = Math.sin(radians(endLat - startLat) / 2);
  const lonTerm = Math.sin(radians(endLon - startLon) / 2);
  const a = latTerm ** 2 + Math.cos(radians(startLat)) * Math.cos(radians(endLat)) * lonTerm ** 2;
  return 12742 * Math.asin(Math.min(1, Math.sqrt(a)));
}

export function directionsUrl(origin: Pin, place: Pick<Place, "pin" | "geo" | "name" | "locality">) {
  const destination = place.pin && place.geo?.precision !== "area"
    ? place.pin.join(",")
    : [place.name, place.locality].filter(Boolean).join(", ");
  const params = new URLSearchParams({ api: "1", origin: origin.join(","), destination });
  return "https://www.google.com/maps/dir/?" + params;
}
