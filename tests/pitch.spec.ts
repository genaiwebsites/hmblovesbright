import { test, expect, type Page } from "@playwright/test";

/** Jump to a point in a section: 0 = its start, 1 = its end. */
const at = (page: Page, sel: string, f: number) =>
  page.evaluate(
    ([sel, f]) => {
      const r = document.querySelector(sel as string)!.getBoundingClientRect();
      scrollTo({ top: r.top + scrollY + (r.height - innerHeight) * (f as number), behavior: "instant" });
    },
    [sel, f] as const
  );

const sections = ["#top", "#red", "#front-page", "#road", "#film", "#match", "#haan", "footer"];

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("bright-intro", "1"));
});

for (const [name, width, height] of [
  ["phone", 360, 740],
  ["tablet", 820, 1180],
  ["laptop", 1280, 720],
  ["wide", 1920, 1080],
] as const) {
  test(`${name}: every section renders, nothing errors, nothing spills sideways`, async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
    page.on("pageerror", (e) => problems.push(String(e)));
    page.on("response", (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
    await page.setViewportSize({ width, height });
    await page.goto("/", { waitUntil: "networkidle" });
    for (const s of sections) {
      await at(page, s, 0.5);
      await page.waitForTimeout(250);
      await expect(page.locator(s)).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), s).toBeLessThanOrEqual(0);
    }
    const broken = await page.evaluate(() => [...document.images].filter((i) => i.complete && !i.naturalWidth).map((i) => i.src));
    expect(broken).toEqual([]);
    expect(problems).toEqual([]);
  });
}

test("the red dot visits every logo and comes home", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const said = page.locator("#red [aria-hidden] p");
  for (const [f, text] of [
    [0, "Ours is the full stop"],
    [0.27, "On Chhat"],
    [0.44, "On Stainless"],
    [0.6, "On GrillGuard"],
    [0.77, "On iGrill"],
    [1, "We might be related"],
  ] as const) {
    await at(page, "#red", f);
    await expect(said).toContainText(text);
  }
});

test("scrolling drives the cab from Kolkata to Burdwan", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await at(page, "#road", 0);
  await expect(page.getByRole("heading", { name: "Kolkata to Burdwan." })).toBeInViewport();
  await at(page, "#road", 1);
  await expect(page.getByRole("heading", { name: "Burdwan. Home." })).toBeInViewport({ ratio: 0.99 });
});

test("a story throws its paper, and the paper opens and closes by keyboard", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await at(page, "#front-page", 0.5);
  await page.getByRole("button", { name: /Jahan khidki/ }).click();
  const paper = page.getByRole("button", { name: "Open the HMB GrillGuard ad full size" });
  await expect(paper).toBeVisible();
  await page.waitForTimeout(1200);
  await paper.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(page.getByRole("button", { name: "Close" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(paper).toBeFocused();
});

for (const [width, height] of [[390, 844], [1024, 768], [1440, 900], [1920, 1080], [2560, 1440]])
  test(`the headline is whole and clear of the billboard at ${width}x${height}`, async ({ browser }) => {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.goto("/", { waitUntil: "load" });
    const r = await page.evaluate(() => {
      const mask = document.querySelectorAll("#top h1 .line-mask")[1];
      const dot = mask.querySelector("[aria-hidden]")!.getBoundingClientRect();
      const board = document.querySelector("#top [role=img]")!.getBoundingClientRect();
      const h1 = document.querySelector("#top h1")!.getBoundingClientRect();
      return { dot: dot.right, mask: mask.getBoundingClientRect().right, board: board.top > h1.bottom ? Infinity : board.left };
    });
    expect(r.dot).toBeLessThanOrEqual(r.mask + 1);
    expect(r.dot).toBeLessThan(r.board);
    await page.close();
  });

test("phone: tapping a headline brings the pile back and shows that paper", async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  await page.goto("/", { waitUntil: "networkidle" });
  // Arrive at the list without ever having seen the pile.
  await page.evaluate(() => {
    const r = document.querySelector("#front-page ul")!.getBoundingClientRect();
    scrollTo({ top: r.top + scrollY - 80, behavior: "instant" });
  });
  await page.getByRole("button", { name: /Ghar ki shaan/ }).tap();
  await expect(page.getByRole("button", { name: "Open the HMB Stainless ad full size" })).toBeInViewport({ ratio: 0.6 });
  await page.close();
});

test("the film plays on its own, pauses, and jumps to a frame", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await page.locator("#film ol").evaluate((e) => e.scrollIntoView({ block: "end", behavior: "instant" }));
  const now = page.locator("#film [aria-current]");
  await expect(now).toHaveAccessibleName("Frame 1: Baarish");
  await expect(now).toHaveAccessibleName("Frame 2: Tup, tup, tup", { timeout: 8000 });
  await page.getByRole("button", { name: "Pause the film" }).click();
  await page.getByRole("button", { name: "Frame 4: Ding dong" }).click();
  await page.waitForTimeout(5500);
  await expect(now).toHaveAccessibleName("Frame 4: Ding dong");
});

test("Haan prints the headline", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await at(page, "#haan", 0);
  await page.getByRole("button", { name: "Haan", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Mubarak ho, HMB." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "HMB loves Bright" })).toBeVisible();
});

test("the other button dodges a mouse, gives in, and ends in a yes", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await at(page, "#haan", 0);
  const no = page.getByRole("button", { name: "Sochna padega" });
  const before = (await no.boundingBox())!;
  await no.hover();
  await page.waitForTimeout(600);
  const after = (await no.boundingBox())!;
  expect(Math.hypot(after.x - before.x, after.y - before.y)).toBeGreaterThan(60);
  for (const label of ["Sochna padega", "Pakka?", "Ek baar aur socho", "Chai pe baat karein?"]) {
    const b = page.getByRole("button", { name: label });
    await b.focus();
    await page.keyboard.press("Enter");
  }
  await expect(page.getByRole("heading", { name: "Mubarak ho, HMB." })).toBeVisible();
});

test("reduced motion: all the content, none of the pinning", async ({ browser }) => {
  const page = await browser.newPage({ reducedMotion: "reduce", viewport: { width: 1280, height: 800 } });
  await page.goto("/", { waitUntil: "networkidle" });
  const heights = await page.evaluate(() => ["#red", "#road"].map((s) => document.querySelector(s)!.getBoundingClientRect().height / innerHeight));
  heights.forEach((h) => expect(h).toBeLessThan(1.2));
  await expect(page.getByRole("button", { name: "Play the film" })).toBeVisible();
  // The road is a strip you scroll sideways yourself.
  const road = page.locator(".road-stage");
  await road.scrollIntoViewIfNeeded();
  await road.evaluate((e) => (e.scrollLeft = e.scrollWidth));
  await expect(page.getByRole("heading", { name: "Burdwan. Home." })).toBeInViewport();
  await page.close();
});

test("without JavaScript the pitch can still be read", async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto("/");
  for (const name of ["Every HMB logo has one touch of red.", "Good morning, front page.", "Kolkata to Burdwan.", "Then it’s nine o’clock.", "Biodata exchanged. Families approve.", "Rishta pakka?"])
    await expect(page.getByRole("heading", { name })).toBeVisible();
  await page.close();
});

test("the old company site is gone", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/HMB loves Bright/);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await expect(page.locator('form, a[href^="tel:"], a[href^="mailto:"]')).toHaveCount(0);
});
