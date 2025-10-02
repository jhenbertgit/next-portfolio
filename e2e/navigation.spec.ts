import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display the logo and navigate to home when clicked', async ({ page }) => {
    const logo = page.locator('img[alt="Logo"]');
    await expect(logo).toBeVisible();

    // Click logo and verify we're still on homepage
    await logo.click();
    await expect(page).toHaveURL('/');
  });

  test('should display navigation links in desktop view', async ({ page }) => {
    // Test for desktop viewport
    await page.setViewportSize({ width: 1280, height: 720 });

    const aboutLink = page.locator('nav a[href="#about"]');
    const projectsLink = page.locator('nav a[href="#projects"]');
    const contactLink = page.locator('nav a[href="#contact"]');

    await expect(aboutLink).toBeVisible();
    await expect(projectsLink).toBeVisible();
    await expect(contactLink).toBeVisible();
  });

  test('should show mobile menu button on mobile view', async ({ page }) => {
    // Test for mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });

    const menuButton = page.locator('button:has(svg)').first();
    await expect(menuButton).toBeVisible();
  });

  test('should open mobile menu and navigate', async ({ page }) => {
    // Test for mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });

    // Click menu button to open
    const menuButton = page.locator('button:has(svg)').first();
    await menuButton.click();

    // Check if menu overlay is visible
    const mobileMenu = page.locator('ul').last();
    await expect(mobileMenu).toBeVisible();

    // Click About link in mobile menu
    await page.locator('a[href="#about"]').last().click();

    // Verify URL contains hash
    await expect(page).toHaveURL('/#about');
  });

  test('should scroll to sections when navigation links are clicked', async ({ page }) => {
    // Click About link
    await page.locator('a[href="#about"]').first().click();
    await page.waitForTimeout(500); // Wait for smooth scroll

    // Verify About section is in viewport
    const aboutSection = page.locator('#about');
    await expect(aboutSection).toBeInViewport();

    // Click Projects link
    await page.locator('a[href="#projects"]').first().click();
    await page.waitForTimeout(500);

    // Verify Projects section is in viewport
    const projectsSection = page.locator('#projects');
    await expect(projectsSection).toBeInViewport();

    // Click Contact link
    await page.locator('a[href="#contact"]').first().click();
    await page.waitForTimeout(500);

    // Verify Contact section is in viewport
    const contactSection = page.locator('#contact');
    await expect(contactSection).toBeInViewport();
  });

  test('should apply backdrop blur effect on scroll', async ({ page }) => {
    const navbar = page.locator('nav');

    // Check initial state (no blur)
    await expect(navbar).not.toHaveClass(/backdrop-blur/);

    // Scroll down
    await page.evaluate(() => window.scrollTo(0, 100));
    await page.waitForTimeout(300);

    // Check if backdrop blur is applied
    await expect(navbar).toHaveClass(/backdrop-blur/);
  });
});
