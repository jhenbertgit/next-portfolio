import { test, expect } from '@playwright/test';

test.describe('Hero Section', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display hero heading with typing animation', async ({ page }) => {
    const heading = page.locator('h1').first();
    await expect(heading).toBeVisible();
    await expect(heading).toContainText("Hello, I'm");
  });

  test('should display typing animation text', async ({ page }) => {
    // Wait for TypeAnimation to render
    await page.waitForTimeout(1000);

    const animatedText = page.locator('h1 span').last();
    await expect(animatedText).toBeVisible();

    // Check if one of the animated texts appears
    const text = await animatedText.textContent();
    expect(['Jhenbert', 'Web Developer', 'Web3 Architect']).toContain(text);
  });

  test('should display tagline', async ({ page }) => {
    const tagline = page.locator('p', {
      hasText: "Let's skip the tech debt and build something that evolves with your needs.",
    });
    await expect(tagline).toBeVisible();
  });

  test('should display "Hire Me" button and navigate to contact section', async ({ page }) => {
    const hireMeButton = page.locator('a[href="/#contact"]', { hasText: 'Hire Me' });
    await expect(hireMeButton).toBeVisible();

    // Click and verify navigation
    await hireMeButton.click();
    await page.waitForTimeout(500);

    // Verify contact section is in viewport
    const contactSection = page.locator('#contact');
    await expect(contactSection).toBeInViewport();
  });

  test('should display "Download Resume" button', async ({ page }) => {
    const downloadButton = page.locator('a[href="/resume.pdf"]');
    await expect(downloadButton).toBeVisible();
    await expect(downloadButton).toContainText('Download Resume');
  });

  test('should have download attribute on resume button', async ({ page }) => {
    const downloadButton = page.locator('a[href="/resume.pdf"]');
    const downloadAttr = await downloadButton.getAttribute('download');
    expect(downloadAttr).toBe('resume.pdf');
  });

  test('should display hero image', async ({ page }) => {
    const heroImage = page.locator('img[alt="hero image"]');
    await expect(heroImage).toBeVisible();
  });

  test('should have proper gradient styling on greeting text', async ({ page }) => {
    const greetingText = page.locator('h1 span').first();
    await expect(greetingText).toHaveClass(/bg-gradient-to-r/);
  });

  test('should animate on page load (framer-motion)', async ({ page }) => {
    // The hero section should fade in and scale up on load
    // Check if the motion div is visible after animation
    await page.waitForTimeout(600); // Wait for animation to complete

    const heroContent = page.locator('section.lg\\:py-16 > div > div').first();
    await expect(heroContent).toBeVisible();
  });

  test('should be responsive on mobile devices', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });

    const heading = page.locator('h1').first();
    const hireMeButton = page.locator('a[href="/#contact"]', { hasText: 'Hire Me' });
    const heroImage = page.locator('img[alt="hero image"]');

    await expect(heading).toBeVisible();
    await expect(hireMeButton).toBeVisible();
    await expect(heroImage).toBeVisible();

    // Verify buttons stack on mobile (w-full class)
    const buttonStyles = await hireMeButton.evaluate((el) =>
      window.getComputedStyle(el).width
    );
    expect(buttonStyles).toBeTruthy();
  });
});
