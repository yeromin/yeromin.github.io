import { wireLanguageSwitch } from "./i18n.js?v=8";

wireLanguageSwitch();

const search = document.querySelector("#repo-search");
const empty = document.querySelector(".repos [role=status]");
const groups = Array.from(document.querySelectorAll(".repo-group"), group => ({
  group,
  count: group.querySelector(".repo-count"),
  entries: Array.from(group.querySelectorAll("li"), row => ({
    row,
    name: normalize(row.querySelector("a").textContent),
  })),
}));

function normalize(value) {
  return value.toLowerCase().replace(/[-_.\s]+/g, " ").trim();
}

function filterRepositories() {
  const query = normalize(search.value);
  let total = 0;
  for (const section of groups) {
    const { group, count, entries } = section;
    let matches = 0;
    for (const { row, name } of entries) {
      row.hidden = !name.includes(query);
      if (!row.hidden) matches++;
    }
    count.textContent = matches;
    total += matches;
    group.hidden = matches === 0;
    if (query) {
      section.wasOpen ??= group.open;
      group.open = true;
    } else if (section.wasOpen !== undefined) {
      group.open = section.wasOpen;
      delete section.wasOpen;
    }
  }
  empty.hidden = total > 0;
}

search.closest("label").hidden = false;
search.addEventListener("input", filterRepositories);
filterRepositories();
