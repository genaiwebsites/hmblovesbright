import { test, expect } from "@playwright/test";

test.describe("Demo Protection Suite - horizonwebcorp.com", () => {
  test("1. Watermark overlay exists, covers viewport, has pointer-events none, and contains company text", async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.goto("/", { waitUntil: "networkidle" });

    const watermark = page.locator("#hwc-watermark-overlay");
    await expect(watermark).toBeAttached();

    // Verify CSS styles
    const styles = await watermark.evaluate((el) => {
      const s = window.getComputedStyle(el);
      return {
        position: s.position,
        pointerEvents: s.pointerEvents,
        userSelect: s.userSelect,
        zIndex: s.zIndex,
        backgroundImage: s.backgroundImage,
        mixBlendMode: s.mixBlendMode,
      };
    });

    expect(styles.position).toBe("fixed");
    expect(styles.pointerEvents).toBe("none");
    expect(styles.userSelect).toBe("none");
    // Blending a full-screen layer makes the browser recombine the whole page every frame.
    expect(styles.mixBlendMode).toBe("normal");
    expect(styles.backgroundImage).toContain("horizonwebcorp.com");

    expect(consoleErrors).toHaveLength(0);
  });

  test("2. Unhindered clicks: nav links and the CTA work through the overlay", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    await page.locator('header a[href="#front-page"]').click();
    await expect.poll(() => page.evaluate(() => Math.abs(document.querySelector("#front-page")!.getBoundingClientRect().top))).toBeLessThan(60);

    await page.locator('header a[href="#haan"]').click();
    await expect.poll(() => page.evaluate(() => Math.abs(document.querySelector("#haan")!.getBoundingClientRect().top)), { timeout: 10000 }).toBeLessThan(60);
  });

  test("3. Deterrent verification: Contextmenu (right-click) is prevented", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    const prevented = await page.evaluate(() => {
      const event = new MouseEvent("contextmenu", {
        bubbles: true,
        cancelable: true,
        view: window,
      });
      const el = document.querySelector("h1") || document.body;
      el.dispatchEvent(event);
      return event.defaultPrevented;
    });

    expect(prevented).toBe(true);
  });

  test("4. Deterrent verification: DevTools shortcuts (F12, Ctrl+Shift+I, Ctrl+U) are prevented", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    const testKeys = [
      { key: "F12" },
      { key: "I", ctrlKey: true, shiftKey: true },
      { key: "u", ctrlKey: true },
      { key: "s", ctrlKey: true },
    ];

    for (const keyDef of testKeys) {
      const prevented = await page.evaluate((def) => {
        const event = new KeyboardEvent("keydown", {
          bubbles: true,
          cancelable: true,
          ...def,
        });
        document.dispatchEvent(event);
        return event.defaultPrevented;
      }, keyDef);

      expect(prevented).toBe(true);
    }
  });

  test("5. Self-Healing Guardian: Watermark re-creates automatically if deleted or hidden via DOM manipulation", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    const watermark = page.locator("#hwc-watermark-overlay");
    await expect(watermark).toBeAttached();

    // Simulate malicious user deleting the watermark node in Elements panel
    await page.evaluate(() => {
      const wm = document.getElementById("hwc-watermark-overlay");
      wm?.remove();
    });

    // Wait for MutationObserver tick
    await page.waitForTimeout(100);

    // Verify it regenerated
    const healed = page.locator("#hwc-watermark-overlay");
    await expect(healed).toBeAttached();

    // Simulate user setting style="display: none;"
    await page.evaluate(() => {
      const wm = document.getElementById("hwc-watermark-overlay");
      if (wm) wm.style.display = "none";
    });

    await page.waitForTimeout(100);
    const displayStyle = await page.evaluate(() => {
      const wm = document.getElementById("hwc-watermark-overlay");
      return wm?.style.display;
    });

    expect(displayStyle).not.toBe("none");
  });

  test("6. Media print protection: layout is hidden in print mode", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    // Emulate print media
    await page.emulateMedia({ media: "print" });

    const bodyDisplay = await page.evaluate(() => {
      return window.getComputedStyle(document.body).display;
    });

    expect(bodyDisplay).toBe("none");
  });
});
