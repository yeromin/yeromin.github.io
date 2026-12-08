import { expect, test } from "@playwright/test";

test("homepage, guide, and posts share a saved language and load their local fonts and assets", async ({ page }) => {
  const failures: string[] = [];
  page.on("pageerror", error => failures.push(error.message));
  page.on("response", response => {
    if (response.status() >= 400) failures.push(`${response.status()} ${response.url()}`);
  });
  await page.goto("/");
  await page.getByLabel("Language").selectOption("pl");
  await expect(page.getByRole("heading", { name: "Warszawskie projekty" })).toBeVisible();
  await page.getByRole("link", { name: "Wycieczki", exact: true }).click();
  await expect(page).toHaveURL(/\/mikrowyprawy\/$/);
  await expect(page.getByRole("heading", { name: "Jednodniowe wycieczki z Warszawy" })).toBeVisible();
  await expect(page.locator("#result-count")).toHaveText(/miejsc/u);
  const firstPhoto = page.locator(".place-photo").first();
  await firstPhoto.scrollIntoViewIfNeeded();
  await expect.poll(() => firstPhoto.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await page.getByRole("link", { name: "Przejdź do archiwum postów na Instagramie" }).click();
  await expect(page).toHaveURL(/\/mikrowyprawy\/posts\/$/);
  await expect(page.getByRole("heading", { name: "Archiwum postów na Instagramie" })).toBeVisible();
  await page.getByRole("searchbox", { name: "Szukaj postów" }).fill("801");
  await expect(page.locator("#post-count")).toHaveText("1 post");
  await expect(page.locator("#post-list a")).toHaveAttribute("href", /Dfz2d6hIBV8/u);
  await page.getByLabel("Język").selectOption("uk");
  await expect(page.locator("html")).toHaveAttribute("lang", "uk");
  const fontsLoaded = await page.evaluate(async () => {
    const glyphs = "ąćęłńóśźż ҐЄІЇґєії";
    const fonts = await Promise.all([
      document.fonts.load('550 32px "Literata Variable"', glyphs),
      document.fonts.load('400 16px "Source Sans 3 Variable"', glyphs),
    ]);
    return fonts.every(matches => matches.length >= 2 && matches.every(font => font.status === "loaded"));
  });
  expect(fontsLoaded).toBe(true);
  await page.reload();
  await expect(page.getByRole("heading", { name: "Архів дописів Instagram" })).toBeVisible();
  await page.getByLabel("Мова").selectOption("en");
  await expect(page.getByRole("heading", { name: "Instagram post index" })).toBeVisible();
  expect(failures).toEqual([]);
});

test("Park Gródek can be found with combined filters and opened with a route and source posts", async ({ page }) => {
  await page.goto("/mikrowyprawy/");
  await page.getByLabel("Language").selectOption("pl");
  await expect(page.locator("#result-count")).toHaveText(/miejsc/u);
  await page.getByRole("button", { name: "Amazing Poland Trip" }).click();
  await page.getByRole("checkbox", { name: "Tylko Polska" }).check();
  await page.getByRole("searchbox", { name: "Szukaj" }).fill("park grodek");
  await page.getByLabel("Aktywność").selectOption("Park & playground");
  await page.getByLabel("Rodzaj przestrzeni").selectOption("Outdoor");
  await page.getByLabel("Dostępność").selectOption("Access unverified");

  const card = page.locator(".place-card");
  await expect(card).toHaveCount(1);
  await expect(card.getByRole("heading", { name: "Park Gródek" })).toBeVisible();
  await expect(card).toContainText("Dawny kamieniołom z turkusową wodą i drewnianymi pomostami.");
  await card.getByRole("button", { name: "Szczegóły" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByText("Polska", { exact: true })).toBeVisible();
  await expect(dialog.getByText("Czas dojazdu", { exact: true })).toBeVisible();
  await expect(dialog.getByText("Czas na miejscu", { exact: true })).toBeVisible();
  await expect(dialog.getByRole("link", { name: "Zaplanuj dojazd" })).toHaveAttribute("href", /google\.com\/maps\/dir\//u);
  await expect(dialog.getByRole("link", { name: /Post 2261/u })).toHaveAttribute("href", /instagram\.com/u);
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(card.getByRole("button", { name: "Szczegóły" })).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
});

test("an invalid imported region does not crash details, and a custom starting point survives reload", async ({ page }) => {
  await page.route("**/mikrowyprawy/data/catalog.json", async route => {
    const response = await route.fetch();
    const catalog: { places: { id: string; country: string }[] } = await response.json();
    const place = catalog.places.find(place => place.id === "APT-AEBB710487");
    if (!place) throw new Error("Missing Park Gródek fixture");
    place.country = "Invalid country from an import";
    await route.fulfill({ json: catalog });
  });
  await page.goto("/mikrowyprawy/");
  await expect(page.locator("#result-count")).toHaveText(/places/u);
  await page.getByRole("button", { name: /From Warsaw centre/u }).click();
  await page.getByRole("textbox", { name: "City or coordinates" }).fill("Krakow, Poland");
  await page.getByRole("button", { name: "Save as Home" }).click();
  await expect(page.locator("#start-name")).toHaveText("Kraków centre");
  await page.reload();
  await expect(page.locator("#start-name")).toHaveText("Kraków centre");
  await expect(page.locator("#result-count")).toHaveText(/places/u);
  await page.getByRole("button", { name: "Amazing Poland Trip" }).click();
  await page.getByRole("searchbox", { name: "Search" }).fill("Park Grodek");
  await page.getByRole("button", { name: "Details" }).click();
  await expect(page.getByRole("dialog").locator("dt").filter({ hasText: /^Country$/u }).locator("+ dd")).toHaveText("Unavailable");
});
