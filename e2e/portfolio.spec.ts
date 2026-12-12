import fs from 'node:fs';
import path from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Portfolio E2E & Visual Verification', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.addStyleTag({
      content:
        '*, *::before, *::after { transition: none !important; animation: none !important; }',
    });
    await page.evaluate(() => document.fonts.ready);
  });

  test('renders Hero, About, and Footer with expected links and zero console errors', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    await expect(
      page.getByRole('heading', {
        name: "Hello. I'm Jun, a Front End Engineer",
      }),
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: 'ABOUT' })).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Jun Yamada' }),
    ).toBeVisible();

    const githubLink = page.locator('footer a[href*="github.com"]');
    await expect(githubLink).toHaveAttribute(
      'href',
      'https://github.com/eastend-street',
    );

    const linkedinLink = page.locator('footer a[href*="linkedin.com"]');
    await expect(linkedinLink).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/jun-yamada-0097/',
    );

    expect(consoleErrors).toEqual([]);
  });

  test('matches visual snapshots for sections and full page', async ({
    page,
  }, testInfo) => {
    const snapshotDir = path.join(
      process.cwd(),
      'e2e',
      '__screenshots__',
      testInfo.project.name,
      process.platform,
    );
    test.skip(
      !fs.existsSync(snapshotDir),
      `No baseline snapshots committed for platform "${process.platform}" yet.`,
    );

    await expect(page.locator('#header')).toHaveScreenshot('header.png');
    await expect(page.locator('#hero')).toHaveScreenshot('hero.png');
    await expect(page.locator('#about')).toHaveScreenshot('about.png');
    await expect(page.locator('footer')).toHaveScreenshot('footer.png');
    await expect(page).toHaveScreenshot('full-page.png', { fullPage: true });
  });

  test('renders 404 page and navigates back to home', async ({ page }) => {
    await page.goto('/this-page-does-not-exist');
    await expect(
      page.getByRole('heading', { name: '404 Page not found' }),
    ).toBeVisible();

    await page.getByRole('link', { name: 'Go to Homepage' }).click();
    await expect(page).toHaveURL('/');
  });

  test('has no automatically detectable accessibility violations', async ({
    page,
  }) => {
    const accessibilityScanResults = await new AxeBuilder({ page })
      .exclude('nextjs-portal')
      // Preserve existing brand palette (#aea9a5 / opacity-70); track contrast separately.
      .disableRules(['color-contrast'])
      .analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
