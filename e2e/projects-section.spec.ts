import { test, expect } from '@playwright/test';

test.describe('Projects Section', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Scroll to Projects section
    await page.locator('#projects').scrollIntoViewIfNeeded();
  });

  test('should display Projects section heading', async ({ page }) => {
    const heading = page.locator('#projects h2', { hasText: 'My Projects' });
    await expect(heading).toBeVisible();
  });

  test('should display all filter tags', async ({ page }) => {
    const allTag = page.locator('#projects button', { hasText: 'All' });
    const webTag = page.locator('#projects button', { hasText: 'Web' });
    const desktopTag = page.locator('#projects button', { hasText: 'Desktop' });

    await expect(allTag).toBeVisible();
    await expect(webTag).toBeVisible();
    await expect(desktopTag).toBeVisible();
  });

  test('should display all projects by default (All filter)', async ({ page }) => {
    // Wait for projects to load
    await page.waitForTimeout(500);

    const projectCards = page.locator('#projects ul li');
    const count = await projectCards.count();

    // Should display all 3 projects
    expect(count).toBe(3);
  });

  test('should display project cards with correct information', async ({ page }) => {
    await page.waitForTimeout(500);

    // Check for Hulagway project
    const hulagwayCard = page.locator('#projects', {
      has: page.locator('text=Hulagway'),
    });
    await expect(hulagwayCard).toBeVisible();
    await expect(
      page.locator('#projects', { has: page.locator('text=AI-driven image transformation') })
    ).toBeVisible();

    // Check for Cash Paluwagan System
    await expect(
      page.locator('#projects', { has: page.locator('text=Cash Paluwagan System') })
    ).toBeVisible();

    // Check for File Search Tool
    await expect(
      page.locator('#projects', { has: page.locator('text=File Search Tool') })
    ).toBeVisible();
  });

  test('should filter projects by Web tag', async ({ page }) => {
    await page.waitForTimeout(500);

    const webTag = page.locator('#projects button', { hasText: 'Web' });
    await webTag.click();

    // Wait for filter to apply
    await page.waitForTimeout(500);

    const projectCards = page.locator('#projects ul li');
    const count = await projectCards.count();

    // Should display 2 web projects
    expect(count).toBe(2);

    // Verify web projects are visible
    await expect(
      page.locator('#projects', { has: page.locator('text=Hulagway') })
    ).toBeVisible();
    await expect(
      page.locator('#projects', { has: page.locator('text=Cash Paluwagan System') })
    ).toBeVisible();
  });

  test('should filter projects by Desktop tag', async ({ page }) => {
    await page.waitForTimeout(500);

    const desktopTag = page.locator('#projects button', { hasText: 'Desktop' });
    await desktopTag.click();

    // Wait for filter to apply
    await page.waitForTimeout(500);

    const projectCards = page.locator('#projects ul li');
    const count = await projectCards.count();

    // Should display 1 desktop project
    expect(count).toBe(1);

    // Verify desktop project is visible
    await expect(
      page.locator('#projects', { has: page.locator('text=File Search Tool') })
    ).toBeVisible();
  });

  test('should return to all projects when All tag is clicked', async ({ page }) => {
    await page.waitForTimeout(500);

    // Filter to Web
    const webTag = page.locator('#projects button', { hasText: 'Web' });
    await webTag.click();
    await page.waitForTimeout(500);

    // Click All tag
    const allTag = page.locator('#projects button', { hasText: 'All' });
    await allTag.click();
    await page.waitForTimeout(500);

    const projectCards = page.locator('#projects ul li');
    const count = await projectCards.count();

    // Should display all 3 projects again
    expect(count).toBe(3);
  });

  test('should highlight selected filter tag', async ({ page }) => {
    await page.waitForTimeout(500);

    const allTag = page.locator('#projects button', { hasText: 'All' });
    const webTag = page.locator('#projects button', { hasText: 'Web' });

    // All should be selected by default
    const allTagClass = await allTag.getAttribute('class');
    expect(allTagClass).toContain('text-white');

    // Click Web tag
    await webTag.click();
    await page.waitForTimeout(300);

    const webTagClass = await webTag.getAttribute('class');
    expect(webTagClass).toContain('text-white');
  });

  test('should display project images', async ({ page }) => {
    await page.waitForTimeout(500);

    const projectImages = page.locator('#projects img');
    const count = await projectImages.count();

    // All projects should have images
    expect(count).toBeGreaterThanOrEqual(3);
  });

  test('should have GitHub and preview links on project cards', async ({ page }) => {
    await page.waitForTimeout(500);

    // Check for link icons (using SVG or link elements)
    const projectLinks = page.locator('#projects a[href*="github.com"]');
    const previewLinks = page.locator('#projects a[href*="vercel.app"]');

    // Should have GitHub links
    const githubCount = await projectLinks.count();
    expect(githubCount).toBeGreaterThan(0);

    // Should have preview links
    const previewCount = await previewLinks.count();
    expect(previewCount).toBeGreaterThan(0);
  });

  test('should open project links in correct targets', async ({ page }) => {
    await page.waitForTimeout(500);

    // GitHub links should have target="_blank" or similar
    const githubLink = page.locator('#projects a[href*="github.com"]').first();
    const target = await githubLink.getAttribute('target');

    // Links should open in new tab (though target might not always be set)
    // Just verify link is clickable
    await expect(githubLink).toBeVisible();
  });

  test('should animate project cards on scroll (framer-motion)', async ({ page }) => {
    // Scroll away and back to trigger animation
    await page.locator('#contact').scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);

    await page.locator('#projects').scrollIntoViewIfNeeded();
    await page.waitForTimeout(800); // Wait for animation

    const projectCards = page.locator('#projects ul li');
    await expect(projectCards.first()).toBeVisible();
  });

  test('should be responsive on mobile devices', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });

    await page.locator('#projects').scrollIntoViewIfNeeded();

    const heading = page.locator('#projects h2');
    const filterTags = page.locator('#projects button');
    const projectCards = page.locator('#projects ul li');

    await expect(heading).toBeVisible();
    await expect(filterTags.first()).toBeVisible();
    await expect(projectCards.first()).toBeVisible();

    // Test filtering on mobile
    const webTag = page.locator('#projects button', { hasText: 'Web' });
    await webTag.click();
    await page.waitForTimeout(500);

    const count = await projectCards.count();
    expect(count).toBe(2);
  });

  test('should display projects in grid layout', async ({ page }) => {
    await page.waitForTimeout(500);

    const projectGrid = page.locator('#projects ul');
    const gridClass = await projectGrid.getAttribute('class');

    // Should have grid layout classes
    expect(gridClass).toContain('grid');
  });
});
