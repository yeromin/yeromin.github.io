import { formatCount, language, t, wireLanguageSwitch } from "../../assets/i18n.ts";
import { catalogCopy, externalLink, loadCatalog, loadCatalogTranslation, normalize } from "../catalog.ts";
import { createBatchRenderer } from "../batch-list.ts";

import { requiredElement } from "../../assets/dom.ts";
import type { CatalogPlace, CatalogPost } from "../model.ts";

const form = requiredElement("#post-search", HTMLFormElement);
const queryInput = requiredElement("[name=q]", HTMLInputElement, form);
const count = requiredElement("#post-count", HTMLElement);
const renderPosts = createBatchRenderer(requiredElement("#post-list", HTMLElement), 30, createItem);

type SearchablePost = CatalogPost & { search: string };

let posts: SearchablePost[] = [];
let placesById = new Map<string, CatalogPlace>();
let loadFailed = false;

function postNote(text: string) {
  if (language === "en") return text;
  const more = text.match(/ \+(\d+) more$/u);
  if (!more) return catalogCopy(text);
  const title = text.slice(0, -more[0].length);
  const quantity = formatCount(Number(more[1]), "placeCount");
  const extra = language === "uk" ? `ще ${quantity}` : `jeszcze ${quantity}`;
  if (language === "uk") return catalogCopy(text).replace(/ \+\d+ more$/u, ` · ${extra}`);
  return `${title} · ${extra}`;
}

function createItem(post: CatalogPost) {
  const li = document.createElement("li");
  const info = document.createElement("div");
  const index = document.createElement("p");
  const note = document.createElement("p");
  index.className = "post-index";
  note.className = "post-title";
  const number = post.number === 0 ? t("pinnedPost") : t("postNumber", post.number);
  const mapped = post.places.length;
  const coverage = mapped === 0 ? t("noMappedPlaces") : formatCount(mapped, "mappedPlaces");
  index.textContent = [number, coverage, post.source && `@${post.source}`].filter(Boolean).join(" · ");
  if (post.source && mapped) {
    const places = post.places.map(id => placesById.get(id)).filter((place): place is CatalogPlace => !!place);
    for (const [position, place] of places.entries()) {
      if (position) note.append(", ");
      note.append(externalLink(place.name, place.map));
    }
    if (post.coverageNote) note.append(" · ", catalogCopy(post.coverageNote));
  } else {
    note.textContent = postNote(post.note);
  }
  info.append(index, note);
  li.append(info, externalLink("Instagram ↗", post.url, "map-link"));
  return li;
}

function render() {
  const query = normalize(queryInput.value).replace(/^[#@]\s*/u, "");
  const matches = posts.filter(post => post.search.includes(query) || String(post.number) === query);
  count.textContent = matches.length === 0 ? t("noPosts") : formatCount(matches.length, "postCount");
  renderPosts(matches);
}

async function renderLanguage() {
  if (!posts.length) {
    count.textContent = t(loadFailed ? "postLoadError" : "loadingPosts");
    return;
  }
  const selectedLanguage = language;
  await loadCatalogTranslation();
  if (language !== selectedLanguage) return;
  for (const post of posts) {
    const localities = post.places.map(id => placesById.get(id)?.locality);
    post.search = normalize([post.note, postNote(post.note), post.source, ...localities].join(" "));
  }
  render();
}

async function init() {
  const catalog = await loadCatalog();
  posts = catalog.posts.map(post => ({ ...post, search: "" }));
  placesById = new Map(catalog.places.map(place => [place.id, place]));
  await renderLanguage();
  form.addEventListener("submit", event => event.preventDefault());
  form.addEventListener("input", render);
}

wireLanguageSwitch(renderLanguage);
init().catch(error => {
  loadFailed = true;
  posts = [];
  renderLanguage();
  console.error(error);
});
