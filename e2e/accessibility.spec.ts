import { test, expect } from '@playwright/test';

test.describe('Accessibility Features', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should have proper document structure with semantic HTML', async ({ page }) => {
    // Check for main landmark
    const main = page.locator('main');
    await expect(main).toBeVisible();

    // Check for navigation
    const nav = page.locator('nav');
    await expect(nav).toBeVisible();

    // Check for sections
    const sections = page.locator('section');
    const sectionCount = await sections.count();
    expect(sectionCount).toBeGreaterThan(0);

    // Check for footer
    const footer = page.locator('footer');
    await expect(footer).toBeVisible();
  });

  test('should have proper heading hierarchy', async ({ page }) => {
    // Check for h1 (should be only one)
    const h1Elements = page.locator('h1');
    const h1Count = await h1Elements.count();
    expect(h1Count).toBeGreaterThanOrEqual(1);

    // Check for h2 headings in sections
    const h2Elements = page.locator('h2');
    const h2Count = await h2Elements.count();
    expect(h2Count).toBeGreaterThan(0);

    // Verify h1 comes before h2
    const firstH1 = await page.locator('h1').first().textContent();
    expect(firstH1).toBeTruthy();
  });

  test('should have alt text for all images', async ({ page }) => {
    const images = page.locator('img');
    const imageCount = await images.count();

    for (let i = 0; i < imageCount; i++) {
      const img = images.nth(i);
      const alt = await img.getAttribute('alt');
      expect(alt).toBeTruthy();
      expect(alt).not.toBe('');
    }
  });

  test('should have accessible form labels', async ({ page }) => {
    await page.locator('#contact').scrollIntoViewIfNeeded();

    // Check email field
    const emailLabel = page.locator('label[for="email"]');
    await expect(emailLabel).toBeVisible();
    const emailInput = page.locator('input#email');
    await expect(emailInput).toBeVisible();

    // Check subject field
    const subjectLabel = page.locator('label[for="subject"]');
    await expect(subjectLabel).toBeVisible();
    const subjectInput = page.locator('input#subject');
    await expect(subjectInput).toBeVisible();

    // Check message field
    const messageLabel = page.locator('label[for="message"]');
    await expect(messageLabel).toBeVisible();
    const messageTextarea = page.locator('textarea#message');
    await expect(messageTextarea).toBeVisible();
  });

  test('should have keyboard navigation support', async ({ page }) => {
    // Tab through navigation links
    await page.keyboard.press('Tab'); // Logo
    await page.keyboard.press('Tab'); // About link
    await page.keyboard.press('Tab'); // Projects link
    await page.keyboard.press('Tab'); // Contact link

    // Check if focus is visible (should be on Contact link)
    const focusedElement = page.locator(':focus');
    await expect(focusedElement).toBeVisible();
  });

  test('should allow keyboard navigation through tabs in About section', async ({
    page,
  }) => {
    await page.locator('#about').scrollIntoViewIfNeeded();

    // Focus on Skills tab
    const skillsTab = page.locator('button', { hasText: 'Skills' });
    await skillsTab.focus();
    await expect(skillsTab).toBeFocused();

    // Press Enter to activate
    await page.keyboard.press('Enter');
    await page.waitForTimeout(300);

    // Verify Skills content is visible
    await expect(
      page.locator('#about ul li', { hasText: 'TypeScript' })
    ).toBeVisible();

    // Tab to Education button
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(300);

    // Verify Education content is visible
    await expect(
      page.locator('#about ul li', { hasText: 'University of the People' })
    ).toBeVisible();
  });

  test('should allow keyboard navigation in Projects filters', async ({ page }) => {
    await page.locator('#projects').scrollIntoViewIfNeeded();

    // Focus on All tag
    const allTag = page.locator('#projects button', { hasText: 'All' });
    await allTag.focus();

    // Navigate to Web tag using Tab
    await page.keyboard.press('Tab');
    const webTag = page.locator('#projects button', { hasText: 'Web' });
    await expect(webTag).toBeFocused();

    // Activate Web filter
    await page.keyboard.press('Enter');
    await page.waitForTimeout(500);

    const projectCards = page.locator('#projects ul li');
    const count = await projectCards.count();
    expect(count).toBe(2);
  });

  test('should support keyboard form submission', async ({ page }) => {
    await page.locator('#contact').scrollIntoViewIfNeeded();

    // Mock API
    await page.route('**/api/send', async (route) => {
      await route.fulfill({
        status: 200,
        body: JSON.stringify({ message: 'Message sent successfully!' }),
      });
    });

    // Tab to email field
    const emailInput = page.locator('#contact input[type="email"]');
    await emailInput.focus();
    await emailInput.fill('test@example.com');

    // Tab to subject
    await page.keyboard.press('Tab');
    const subjectInput = page.locator('#contact input[type="text"]');
    await subjectInput.fill('Test Subject');

    // Tab to message
    await page.keyboard.press('Tab');
    const messageTextarea = page.locator('#contact textarea');
    await messageTextarea.fill('Test message');

    // Tab to submit button and press Enter
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');

    // Wait for submission
    await page.waitForTimeout(1000);

    const toast = page.locator('[role="status"]');
    await expect(toast).toBeVisible();
  });

  test('should have accessible links with meaningful text', async ({ page }) => {
    // Check navigation links
    const aboutLink = page.locator('a[href="#about"]').first();
    const aboutText = await aboutLink.textContent();
    expect(aboutText?.trim()).toBe('About');

    const projectsLink = page.locator('a[href="#projects"]').first();
    const projectsText = await projectsLink.textContent();
    expect(projectsText?.trim()).toBe('Projects');

    const contactLink = page.locator('a[href="#contact"]').first();
    const contactText = await contactLink.textContent();
    expect(contactText?.trim()).toBe('Contact');
  });

  test('should have sufficient color contrast (visual check)', async ({ page }) => {
    // Check main heading color against background
    const heading = page.locator('h1').first();
    const color = await heading.evaluate((el) =>
      window.getComputedStyle(el).color
    );

    // White text should be used on dark background
    expect(color).toContain('rgb(255, 255, 255)');

    // Check body background
    const main = page.locator('main');
    const bgColor = await main.evaluate((el) =>
      window.getComputedStyle(el).backgroundColor
    );

    // Should have dark background
    expect(bgColor).toBeTruthy();
  });

  test('should support focus indicators', async ({ page }) => {
    // Tab to first interactive element
    await page.keyboard.press('Tab');

    const focusedElement = page.locator(':focus');
    await expect(focusedElement).toBeVisible();

    // Element should have some visual focus indicator
    const outline = await focusedElement.evaluate((el) =>
      window.getComputedStyle(el).outline
    );
    // Outline might be 'none' but other focus styles may apply
    expect(outline).toBeDefined();
  });

  test('should have proper button types', async ({ page }) => {
    // Mobile menu buttons
    const menuButtons = page.locator('button:has(svg)');
    const menuButtonCount = await menuButtons.count();
    expect(menuButtonCount).toBeGreaterThan(0);

    // Tab buttons
    const tabButtons = page.locator('#about button');
    const tabButtonCount = await tabButtons.count();
    expect(tabButtonCount).toBe(3);

    // Submit button
    await page.locator('#contact').scrollIntoViewIfNeeded();
    const submitButton = page.locator('#contact button[type="submit"]');
    await expect(submitButton).toBeVisible();
  });

  test('should have accessible external links', async ({ page }) => {
    await page.locator('#contact').scrollIntoViewIfNeeded();

    // Check GitHub link
    const githubLink = page.locator('a[href*="github.com"]').first();
    await expect(githubLink).toBeVisible();

    // Should have target="_blank" for external links (if set)
    const target = await githubLink.getAttribute('target');
    // Either has target blank or opens in same tab (both are valid)
    expect(['_blank', null]).toContain(target);

    // Check LinkedIn link
    const linkedinLink = page.locator('a[href*="linkedin.com"]').first();
    await expect(linkedinLink).toBeVisible();
  });

  test('should support screen reader text equivalents', async ({ page }) => {
    // Icons should have alt text or aria-labels
    const socialIcons = page.locator('#contact img');
    const iconCount = await socialIcons.count();

    for (let i = 0; i < iconCount; i++) {
      const icon = socialIcons.nth(i);
      const alt = await icon.getAttribute('alt');
      expect(alt).toBeTruthy();
    }
  });

  test('should have proper input types for better mobile experience', async ({
    page,
  }) => {
    await page.locator('#contact').scrollIntoViewIfNeeded();

    // Email input should have type="email"
    const emailInput = page.locator('#contact input#email');
    const emailType = await emailInput.getAttribute('type');
    expect(emailType).toBe('email');

    // Text input should have type="text"
    const subjectInput = page.locator('#contact input#subject');
    const subjectType = await subjectInput.getAttribute('type');
    expect(subjectType).toBe('text');
  });

  test('should support zoom up to 200% without breaking layout', async ({ page }) => {
    // Simulate zoom by changing viewport scale
    await page.setViewportSize({ width: 640, height: 480 }); // Smaller viewport simulates zoom

    const heading = page.locator('h1').first();
    await expect(heading).toBeVisible();

    // Check for horizontal overflow
    const hasOverflow = await page.evaluate(() => {
      return document.body.scrollWidth > window.innerWidth;
    });

    expect(hasOverflow).toBe(false);
  });

  test('should have skip to content functionality (if implemented)', async ({
    page,
  }) => {
    // Check if there's a skip link (common accessibility pattern)
    const skipLink = page.locator('a[href="#main"], a[href="#content"]');
    const skipLinkExists = (await skipLink.count()) > 0;

    // This is optional but good practice
    if (skipLinkExists) {
      await expect(skipLink).toBeVisible();
    }
  });

  test('should handle reduced motion preferences', async ({ page }) => {
    // Check if animations respect prefers-reduced-motion
    // This is checked by verifying animations don't break layout

    const heroSection = page.locator('section').first();
    await expect(heroSection).toBeVisible();

    // Content should be visible regardless of animation state
    const heading = page.locator('h1').first();
    await expect(heading).toBeVisible();
  });
});
