import { test, expect } from "@playwright/test";

test.describe("Portfolio - Home", () => {
   test("the home screen loads correctly", async ({ page }) => {
      await page.goto("/");
      await expect(page).toHaveTitle(/Santiago/i);
   });

   test("renders the main sections", async ({ page }) => {
      await page.goto("/");

      for (const name of [/productos/i, /contenido/i, /experiencia/i, /sobre mí/i]) {
         await expect(page.getByRole("heading", { name })).toBeVisible();
      }
   });

   test("shows the featured products with live links", async ({ page }) => {
      await page.goto("/");

      for (const [name, url] of [
         ["laburoDev", "laburodev.santiagogoncalvez.com"],
         ["resu", "resu.santiagogoncalvez.com"],
         ["minCV", "mincv.santiagogoncalvez.com"],
      ] as const) {
         const link = page.getByRole("link", { name: new RegExp(`Visitar ${name}`, "i") });
         await expect(link).toHaveAttribute("href", new RegExp(url.replaceAll(".", "\\.")));
      }
   });

   test("the main external links work.", async ({ page }) => {
      await page.goto("/");

      const githubLink = page.getByRole("link", {
         name: /perfil de github/i,
      });
      await expect(githubLink).toHaveAttribute(
         "href",
         /github\.com\/santiagogoncalvez/,
      );

      const linkedinLink = page.getByRole("link", {
         name: /linkedin/i,
      }).first();
      await expect(linkedinLink).toHaveAttribute("href", /linkedin\.com/);
   });

   test("el theme toggle cambia el tema", async ({ page }) => {
      await page.goto("/");

      const html = page.locator("html");
      const toggleButton = page.locator("#theme-toggle-btn");
      const darkOption = page.getByText("Oscuro", { exact: true });

      const wasDark = await html.evaluate((el) =>
         el.classList.contains("dark"),
      );

      // Abrimos el menú
      await toggleButton.click();

      // Click real en la opción Oscuro
      await darkOption.click();

      // Esperamos a que el HTML tenga la clase dark
      await expect(html).toHaveClass(/dark/);

      const isDarkNow = await html.evaluate((el) =>
         el.classList.contains("dark"),
      );

      expect(isDarkNow).not.toBe(wasDark);
   });
});
